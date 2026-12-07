import { createFileRoute, ClientOnly } from "@tanstack/react-router";
import { SolChat } from "@/components/sol-chat";
import { pageHead } from "@/lib/metadata";

export const Route = createFileRoute("/sol")({
  head: () =>
    pageHead(
      "Converse com a Sol",
      "Crie conversas, retome seu histórico e tire dúvidas sobre as sete Conexões iGreen com a Sol.",
    ),
  component: Sol,
});

function Sol() {
  return (
    <main className="page-width sol-page">
      <div className="sol-intro">
        <div className="eyebrow text-primary">Um atendimento no seu ritmo</div>
        <h1>Uma boa decisão começa com uma conversa.</h1>
        <p>
          Crie um novo assunto, retome uma conversa anterior e, sempre que quiser, fale com uma
          pessoa.
        </p>
      </div>
      <ClientOnly fallback={<p className="p-8">Abrindo atendimento…</p>}>
        <SolChat />
      </ClientOnly>
    </main>
  );
}
