import { createFileRoute, ClientOnly } from "@tanstack/react-router";
import { SolChat } from "@/components/sol-chat";
import { pageHead } from "@/lib/metadata";

export const Route = createFileRoute("/sol")({
  head: () =>
    pageHead(
      "Converse com a Sol",
      "Crie conversas, retome seu histórico e tire dúvidas sobre as Conexões iGreen e o iGreen Club com a Sol.",
    ),
  component: Sol,
});

function Sol() {
  return (
    <main className="sol-screen">
      <ClientOnly fallback={<p className="p-8">Abrindo atendimento…</p>}>
        <SolChat />
      </ClientOnly>
    </main>
  );
}
