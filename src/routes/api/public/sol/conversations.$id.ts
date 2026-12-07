import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

const headers = { "Cache-Control": "no-store" };
const idSchema = z.uuid();

export const Route = createFileRoute("/api/public/sol/conversations/$id")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const parsedId = idSchema.safeParse(params.id);
        if (!parsedId.success)
          return Response.json(
            { error: "Conversa não encontrada.", code: "NOT_FOUND" },
            { status: 404, headers },
          );
        try {
          const { readConversation } = await import("@/lib/sol-session.server");
          const conversation = await readConversation(parsedId.data);
          if (!conversation)
            return Response.json(
              {
                error: "Esta conversa não existe mais ou pertence a outra sessão.",
                code: "NOT_FOUND",
              },
              { status: 404, headers },
            );
          const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
          const { data, error } = await supabaseAdmin
            .from("sol_messages")
            .select("id,role,content,client_message_id")
            .eq("conversation_id", conversation.id)
            .order("created_at");
          if (error)
            return Response.json(
              { error: "Não foi possível carregar as mensagens.", code: "LOAD_FAILED" },
              { status: 500, headers },
            );
          return Response.json(
            {
              conversation: conversation.summary,
              messages: (data ?? []).map((message) => ({
                id: message.id,
                role: message.role,
                content: message.content,
                clientMessageId: message.client_message_id,
              })),
            },
            { headers },
          );
        } catch {
          return Response.json(
            { error: "Não foi possível abrir esta conversa.", code: "LOAD_FAILED" },
            { status: 500, headers },
          );
        }
      },
      PATCH: async ({ request, params }) => {
        const { readConversation, sameOrigin } = await import("@/lib/sol-session.server");
        if (!sameOrigin(request)) return new Response(null, { status: 403 });
        const parsedId = idSchema.safeParse(params.id);
        const body = z
          .object({ title: z.string().trim().min(1).max(80) })
          .safeParse(await request.json().catch(() => null));
        if (!parsedId.success || !body.success)
          return Response.json(
            { error: "Escolha um nome de 1 a 80 caracteres.", code: "INVALID_TITLE" },
            { status: 400, headers },
          );
        const conversation = await readConversation(parsedId.data);
        if (!conversation)
          return Response.json(
            { error: "Conversa não encontrada.", code: "NOT_FOUND" },
            { status: 404, headers },
          );
        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const { error } = await supabaseAdmin
          .from("sol_conversations")
          .update({ title: body.data.title, updated_at: new Date().toISOString() })
          .eq("id", conversation.id);
        if (error)
          return Response.json(
            { error: "Não foi possível renomear.", code: "RENAME_FAILED" },
            { status: 500, headers },
          );
        return Response.json({ ok: true, title: body.data.title }, { headers });
      },
      POST: async ({ request, params }) => {
        const { readConversation, sameOrigin } = await import("@/lib/sol-session.server");
        if (!sameOrigin(request)) return new Response(null, { status: 403 });
        const parsedId = idSchema.safeParse(params.id);
        const body = z
          .object({ action: z.literal("cancel"), generationId: z.uuid().optional() })
          .safeParse(await request.json().catch(() => null));
        if (!parsedId.success || !body.success)
          return Response.json(
            { error: "Não foi possível identificar a resposta.", code: "INVALID_REQUEST" },
            { status: 400, headers },
          );
        const conversation = await readConversation(parsedId.data);
        if (!conversation)
          return Response.json(
            { error: "Conversa não encontrada.", code: "NOT_FOUND" },
            { status: 404, headers },
          );
        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        let query = supabaseAdmin
          .from("sol_conversations")
          .update({
            busy_until: null,
            generation_id: null,
            updated_at: new Date().toISOString(),
          })
          .eq("id", conversation.id);
        if (body.data.generationId) query = query.eq("generation_id", body.data.generationId);
        const { error } = await query;
        if (error)
          return Response.json(
            { error: "Não foi possível liberar a conversa.", code: "CANCEL_FAILED" },
            { status: 500, headers },
          );
        return Response.json({ ok: true }, { headers });
      },
      DELETE: async ({ request, params }) => {
        const { readConversation, sameOrigin } = await import("@/lib/sol-session.server");
        if (!sameOrigin(request)) return new Response(null, { status: 403 });
        const parsedId = idSchema.safeParse(params.id);
        if (!parsedId.success)
          return Response.json(
            { error: "Conversa não encontrada.", code: "NOT_FOUND" },
            { status: 404, headers },
          );
        const conversation = await readConversation(parsedId.data);
        if (!conversation) return Response.json({ ok: true }, { headers });
        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const { error } = await supabaseAdmin
          .from("sol_conversations")
          .delete()
          .eq("id", conversation.id);
        if (error)
          return Response.json(
            { error: "Não foi possível excluir esta conversa.", code: "DELETE_FAILED" },
            { status: 500, headers },
          );
        return Response.json({ ok: true }, { headers });
      },
    },
  },
});
