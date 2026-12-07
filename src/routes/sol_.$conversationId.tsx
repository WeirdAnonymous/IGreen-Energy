import { ClientOnly, createFileRoute } from "@tanstack/react-router";
import { SolChat } from "@/components/sol-chat";
import { pageHead } from "@/lib/metadata";

export const Route = createFileRoute("/sol_/$conversationId")({
  head: () =>
    pageHead(
      "Sua conversa com a Sol",
      "Continue uma conversa privada com a Sol e retome suas dúvidas de onde parou.",
    ),
  component: SolConversation,
});

function SolConversation() {
  const { conversationId } = Route.useParams();
  return (
    <main className="page-width sol-page">
      <div className="sol-intro compact">
        <div className="eyebrow text-primary">Conversa privada neste navegador</div>
        <h1>Continue de onde parou.</h1>
      </div>
      <ClientOnly fallback={<p className="p-8">Recuperando conversa…</p>}>
        <SolChat key={conversationId} conversationId={conversationId} />
      </ClientOnly>
    </main>
  );
}
