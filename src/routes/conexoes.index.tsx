import { createFileRoute } from "@tanstack/react-router";
import { ConnectionCards } from "@/components/connections";
import { pageHead } from "@/lib/metadata";
export const Route = createFileRoute("/conexoes/")({
  head: () =>
    pageHead("Soluções iGreen", "Explore as oito Conexões iGreen e conheça o aplicativo iGreen Club."),
  component: Connections,
});
function Connections() {
  return (
    <main className="content-page page-width">
      <div className="eyebrow text-primary">Soluções para cada momento</div>
      <h1 className="mt-4">Conheça as soluções iGreen</h1>
      <p className="section-intro mb-8">
        Explore as oito Conexões e conheça também o iGreen Club, o aplicativo gratuito que reúne
        benefícios e ajuda a acompanhar os serviços contratados.
      </p>
      <ConnectionCards />
    </main>
  );
}
