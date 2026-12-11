import { createFileRoute } from "@tanstack/react-router";
import { ConnectionCards } from "@/components/connections";
import { pageHead } from "@/lib/metadata";
export const Route = createFileRoute("/conexoes/")({
  head: () =>
    pageHead("Nossas Conexões", "Explore a Conexão Green, Solar, Placas, Livre, Mob, Seguros, Telecom e Aqua."),
  component: Connections,
});
function Connections() {
  return (
    <main className="content-page page-width">
      <div className="eyebrow text-primary">Soluções para cada momento</div>
      <h1 className="mt-4">As Conexões iGreen</h1>
      <p className="section-intro mb-8">
        Você pode usar mais de uma Conexão ao mesmo tempo e acompanhar os serviços pelo iGreen Club.
      </p>
      <ConnectionCards />
    </main>
  );
}
