import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

const headers = { "Cache-Control": "no-store" };

export const Route = createFileRoute("/api/public/sol/session")({
  server: {
    handlers: {
      GET: async () => {
        try {
          const { getSessionHash, listConversations } = await import("@/lib/sol-session.server");
          const [tokenHash, conversations] = await Promise.all([
            getSessionHash(),
            listConversations(),
          ]);
          return Response.json({ active: Boolean(tokenHash), conversations }, { headers });
        } catch {
          return Response.json(
            { error: "Não foi possível carregar suas conversas. Tente novamente." },
            { status: 500, headers },
          );
        }
      },
      POST: async ({ request }) => {
        const { createConversation, sameOrigin } = await import("@/lib/sol-session.server");
        if (!sameOrigin(request)) return new Response(null, { status: 403 });
        const body = z
          .object({ consent: z.literal(true) })
          .safeParse(await request.json().catch(() => null));
        if (!body.success)
          return Response.json(
            { error: "Confirme o armazenamento da conversa.", code: "CONSENT_REQUIRED" },
            { status: 400, headers },
          );
        try {
          const conversationId = await createConversation(request);
          return Response.json({ active: true, conversationId }, { headers });
        } catch (error) {
          // aparece em Vercel > Logs: mostra a causa real (variável faltando, tabela inexistente...)
          console.error("[sol/session] falha ao criar conversa:", error);
          const limited = error instanceof Error && error.message === "LIMIT_REACHED";
          return Response.json(
            {
              error: limited
                ? "Você chegou ao limite de 50 conversas. Exclua uma conversa antes de criar outra."
                : "Não foi possível iniciar a conversa. Verifique sua conexão e tente novamente.",
              code: limited ? "LIMIT_REACHED" : "CREATE_FAILED",
            },
            { status: limited ? 409 : 500, headers },
          );
        }
      },
      DELETE: async ({ request }) => {
        const { getSessionHash, sameOrigin, clearConversationCookie } =
          await import("@/lib/sol-session.server");
        if (!sameOrigin(request)) return new Response(null, { status: 403 });
        const tokenHash = await getSessionHash();
        if (tokenHash) {
          const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
          const { error } = await supabaseAdmin
            .from("sol_conversations")
            .delete()
            .eq("token_hash", tokenHash);
          if (error)
            return Response.json(
              { error: "Não foi possível excluir todo o histórico.", code: "DELETE_FAILED" },
              { status: 500, headers },
            );
        }
        clearConversationCookie();
        return Response.json({ active: false, conversations: [] }, { headers });
      },
    },
  },
});
