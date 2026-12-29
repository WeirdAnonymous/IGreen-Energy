import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

const headers = { "Cache-Control": "no-store" };
const requestSchema = z.object({
  conversationId: z.uuid(),
  text: z.string().trim().min(1).max(4000),
  messageId: z.uuid(),
  generationId: z.uuid(),
});

export const Route = createFileRoute("/api/public/sol/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const { getSessionHash, readConversation, sameOrigin } =
          await import("@/lib/sol-session.server");
        if (!sameOrigin(request)) return new Response(null, { status: 403 });
        if (!(await getSessionHash()))
          return Response.json(
            {
              error: "Sua sessão expirou. Comece um novo atendimento para continuar.",
              code: "SESSION_EXPIRED",
            },
            { status: 401, headers },
          );
        const parsed = requestSchema.safeParse(await request.json().catch(() => null));
        if (!parsed.success)
          return Response.json(
            {
              error: "Envie uma pergunta de 1 a 4.000 caracteres e identifique a conversa.",
              code: "INVALID_REQUEST",
            },
            { status: 400, headers },
          );

        let conversation;
        try {
          conversation = await readConversation(parsed.data.conversationId);
        } catch {
          return Response.json(
            { error: "Não foi possível abrir esta conversa.", code: "LOAD_FAILED" },
            { status: 500, headers },
          );
        }
        if (!conversation)
          return Response.json(
            {
              error: "Esta conversa foi excluída ou não pertence a esta sessão.",
              code: "NOT_FOUND",
            },
            { status: 404, headers },
          );

        const { solInstructionsFor } = await import("@/lib/sol-prompt.server");
        const { getSolAIConfig, streamSolCompletion, SolAIError } = await import("@/lib/sol-ai-provider.server");
        if (!getSolAIConfig().configured) {
          return Response.json(
            { error: "A Sol ainda não está conectada a um provedor de IA. Configure as variáveis SOL_AI_* no servidor.", code: "AI_NOT_CONFIGURED" },
            { status: 503, headers },
          );
        }
        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const { conversationId, text, messageId, generationId } = parsed.data;
        const now = new Date().toISOString();
        const lockUntil = new Date(Date.now() + 180000).toISOString();

        const releaseLock = async () => {
          const { error } = await supabaseAdmin
            .from("sol_conversations")
            .update({ busy_until: null, generation_id: null })
            .eq("id", conversationId)
            .eq("generation_id", generationId);
          if (error) console.error("Sol lock cleanup failed");
        };

        // Limite de perguntas, para ninguém gastar a cota da IA.
        const since = new Date(Date.now() - 10 * 60 * 1000).toISOString();
        const recent = () =>
          supabaseAdmin
            .from("sol_messages")
            .select("id,sol_conversations!inner(token_hash)", { count: "exact", head: true })
            .eq("role", "user")
            .gte("created_at", since);
        const [mine, everyone] = await Promise.all([
          recent().eq("sol_conversations.token_hash", (await getSessionHash())!),
          recent(),
        ]);
        if ((mine.count ?? 0) >= 10 || (everyone.count ?? 0) >= 60)
          return Response.json(
            {
              error:
                "Muitas perguntas em pouco tempo. Aguarde alguns minutos ou fale no WhatsApp.",
              code: "RATE_LIMIT",
            },
            { status: 429, headers },
          );

        const lock = await supabaseAdmin
          .from("sol_conversations")
          .update({
            busy_until: lockUntil,
            generation_id: generationId,
            updated_at: now,
          })
          .eq("id", conversationId)
          .or(`busy_until.is.null,busy_until.lt.${now}`)
          .select("id")
          .maybeSingle();
        if (lock.error)
          return Response.json(
            {
              error: "Não foi possível verificar o estado desta conversa. Tente novamente.",
              code: "LOCK_FAILED",
            },
            { status: 500, headers },
          );
        if (!lock.data)
          return Response.json(
            {
              error:
                "Esta conversa ainda tem uma resposta em andamento. Você pode parar e recuperar antes de tentar novamente.",
              code: "BUSY",
            },
            { status: 409, headers },
          );

        const saved = await supabaseAdmin.from("sol_messages").insert({
          conversation_id: conversationId,
          role: "user",
          content: text,
          client_message_id: messageId,
        });
        if (saved.error) {
          if (saved.error.code === "23505") {
            const existing = await supabaseAdmin
              .from("sol_messages")
              .select("content")
              .eq("conversation_id", conversationId)
              .eq("client_message_id", messageId)
              .maybeSingle();
            if (existing.error || existing.data?.content !== text) {
              await releaseLock();
              return Response.json(
                {
                  error:
                    "Esta identificação já foi usada em outra pergunta. Atualize a conversa e tente novamente.",
                  code: "MESSAGE_CONFLICT",
                },
                { status: 409, headers },
              );
            }
          } else {
            await releaseLock();
            return Response.json(
              { error: "Não foi possível salvar sua pergunta.", code: "SAVE_QUESTION_FAILED" },
              { status: 500, headers },
            );
          }
        }

        // Bound prompt size for long-running chats. The full transcript remains saved
        // and visible in the history; only the latest 40 messages are sent as live context.
        const history = await supabaseAdmin
          .from("sol_messages")
          .select("role,content")
          .eq("conversation_id", conversationId)
          .order("created_at", { ascending: false })
          .limit(40);
        if (history.error) {
          await releaseLock();
          return Response.json(
            { error: "Não foi possível abrir seu histórico.", code: "LOAD_FAILED" },
            { status: 500, headers },
          );
        }

        const title = text.length > 60 ? `${text.slice(0, 57)}…` : text;
        const { error: activityError } = await supabaseAdmin
          .from("sol_conversations")
          .update({
            last_message_at: now,
            ...(conversation.title === "Nova conversa" ? { title } : {}),
          })
          .eq("id", conversationId);
        if (activityError) console.error("Sol activity update failed");

        const messages = [...(history.data ?? [])].reverse().map((message) => ({
          role: message.role as "user" | "assistant",
          content: message.content,
        }));
        const encoder = new TextEncoder();
        const stream = new ReadableStream<Uint8Array>({
          async start(controller) {
            let answer = "";
            let transportOpen = true;
            const send = (event: object) => {
              if (!transportOpen || request.signal.aborted) return;
              try {
                controller.enqueue(encoder.encode(`${JSON.stringify(event)}\n`));
              } catch {
                transportOpen = false;
              }
            };
            send({ type: "progress" });
            const progressHeartbeat = setInterval(() => send({ type: "progress" }), 10000);
            // Lease renewal prevents a valid long response from being mistaken for a stale lock.
            const leaseHeartbeat = setInterval(async () => {
              const lease = new Date(Date.now() + 180000).toISOString();
              const { error } = await supabaseAdmin
                .from("sol_conversations")
                .update({ busy_until: lease })
                .eq("id", conversationId)
                .eq("generation_id", generationId);
              if (error) console.error("Sol lease renewal failed");
            }, 30000);
            try {
              for await (const delta of streamSolCompletion({
                instructions: solInstructionsFor(messages),
                messages,
                signal: request.signal,
              })) {
                answer += delta;
                send({ type: "delta", text: delta });
              }
              if (!answer.trim()) throw new Error("Resposta indisponível.");
              const completion = await supabaseAdmin.rpc("complete_sol_response", {
                p_conversation_id: conversationId,
                p_generation_id: generationId,
                p_content: answer,
              });
              if (completion.error) throw completion.error;
              if (!completion.data)
                throw new Error("A conversa foi excluída ou esta resposta foi cancelada.");
              send({ type: "done", saved: true });
            } catch (error) {
              if (error instanceof SolAIError) console.error("Sol provider error", error.code, error.status);
              else console.error("Sol response failed");
              const rateLimited = error instanceof SolAIError && error.code === "AI_RATE_LIMIT";
              send({
                type: "error",
                message: request.signal.aborted
                  ? "Resposta interrompida. O trecho exibido não foi salvo como concluído."
                  : rateLimited
                    ? "A Sol está recebendo muitas perguntas. Aguarde um pouco antes de tentar novamente."
                    : error instanceof SolAIError && error.code === "AI_NOT_CONFIGURED"
                      ? "A Sol ainda não foi configurada pelo administrador."
                      : "A Sol não conseguiu concluir esta resposta. Sua pergunta foi salva; tente novamente ou fale com a equipe iGreen pelo WhatsApp.",
              });
            } finally {
              clearInterval(progressHeartbeat);
              clearInterval(leaseHeartbeat);
              if (transportOpen && !request.signal.aborted) {
                try {
                  controller.close();
                } catch {
                  transportOpen = false;
                }
              }
              await releaseLock();
            }
          },
        });
        return new Response(stream, {
          headers: {
            ...headers,
            "Content-Type": "application/x-ndjson",
            "X-Content-Type-Options": "nosniff",
            "X-Accel-Buffering": "no",
          },
        });
      },
    },
  },
});
