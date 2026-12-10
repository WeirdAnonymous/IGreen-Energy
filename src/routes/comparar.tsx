import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, GitCompareArrows, MessageCircle } from "lucide-react";
import { connections, type ConnectionId } from "@/lib/connections";
import { pageHead } from "@/lib/metadata";
import { whatsappUrl } from "@/lib/contact";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/comparar")({
  head: () =>
    pageHead(
      "Compare as Conexões",
      "Compare público, funcionamento, pagamento, propriedade e cuidados das oito Conexões iGreen.",
    ),
  component: Compare,
});

const rows = [
  { key: "audience", label: "Para quem" },
  { key: "installation", label: "Como funciona" },
  { key: "payment", label: "Pagamento e condições" },
  { key: "ownership", label: "Propriedade" },
  { key: "attention", label: "Cuidados e limitações" },
] as const;

function Compare() {
  const [first, setFirst] = useState<ConnectionId>("green");
  const [second, setSecond] = useState<ConnectionId>("solar");
  const a = connections.find((item) => item.id === first) ?? connections[0];
  const b = connections.find((item) => item.id === second) ?? connections[1];

  function ConnectionSelect({
    id,
    value,
    onChange,
  }: {
    id: string;
    value: ConnectionId;
    onChange: (value: ConnectionId) => void;
  }) {
    return (
      <label className="compare-select" htmlFor={id}>
        <span>Escolha uma Conexão</span>
        <select
          id={id}
          value={value}
          onChange={(event) => {
            const selected = connections.find((item) => item.id === event.target.value);
            if (selected) onChange(selected.id);
          }}
        >
          {connections.map((connection) => (
            <option key={connection.id} value={connection.id}>
              Conexão {connection.name}
            </option>
          ))}
        </select>
      </label>
    );
  }

  return (
    <main className="content-page page-width">
      <div className="feature-heading">
        <div className="eyebrow text-primary">
          <GitCompareArrows /> Comparador inteligente
        </div>
        <h1>Veja as diferenças lado a lado.</h1>
        <p>
          Compare duas opções usando somente as informações dos guias. A proposta e o contrato
          continuam sendo a referência para a sua contratação.
        </p>
      </div>
      <div className="compare-selects">
        <ConnectionSelect id="first-connection" value={first} onChange={setFirst} />
        <ConnectionSelect id="second-connection" value={second} onChange={setSecond} />
      </div>
      <div className="comparison-table-wrap">
        <table className="comparison-table">
          <caption className="sr-only">
            Comparação entre Conexão {a.name} e Conexão {b.name}
          </caption>
          <thead>
            <tr>
              <th scope="col">Critério</th>
              <th scope="col">Conexão {a.name}</th>
              <th scope="col">Conexão {b.name}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Categoria</th>
              <td>{a.category}</td>
              <td>{b.category}</td>
            </tr>
            {rows.map((row) => (
              <tr key={row.key}>
                <th scope="row">{row.label}</th>
                <td>{a.comparison[row.key]}</td>
                <td>{b.comparison[row.key]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="feature-actions">
        <Button size="lg" asChild>
          <Link to="/sol">
            Perguntar à Sol <ArrowUpRight />
          </Link>
        </Button>
        <Button size="lg" variant="outline" asChild>
          <a href={whatsappUrl(`${a.name} ou ${b.name}`)} target="_blank" rel="noreferrer">
            <MessageCircle /> Conversar com o licenciado
          </a>
        </Button>
      </div>
    </main>
  );
}
