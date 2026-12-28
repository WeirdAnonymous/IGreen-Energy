import { savePendingQuestion } from "@/lib/sol-pending";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, BookOpen, Search } from "lucide-react";
import { connections } from "@/lib/connections";
import { knowledgeEntries, searchKnowledge } from "@/lib/knowledge";
import { pageHead } from "@/lib/metadata";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/conhecimento")({
  head: () =>
    pageHead(
      "Central de conhecimento",
      "Pesquise explicações, condições, cuidados e dúvidas nos conteúdos aprovados das Conexões iGreen.",
    ),
  component: Knowledge,
});

function Knowledge() {
  const [query, setQuery] = useState("");
  const results = searchKnowledge(query);
  const hasQuery = Boolean(query.trim());

  return (
    <main className="content-page page-width">
      <div className="feature-heading">
        <div className="eyebrow text-primary">
          <BookOpen /> Central de conhecimento
        </div>
        <h1>Busque nos guias, entenda sem siglas.</h1>
        <p>
          Procure por temas como “vistoria”, “portabilidade”, “Fio B”, “cancelamento” ou compare uma
          Conexão. Os resultados vêm das explicações publicadas neste site.
        </p>
      </div>
      <label className="knowledge-search">
        <Search aria-hidden="true" />
        <span className="sr-only">Buscar nos guias</span>
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="O que você quer entender?"
          autoComplete="off"
        />
        {hasQuery && <span>{results.length} resultados</span>}
      </label>

      {hasQuery ? (
        <section className="knowledge-results" aria-live="polite">
          {results.length ? (
            results.map((entry) => (
              <article key={entry.id} className="knowledge-result">
                <div className="eyebrow text-primary">Conexão {entry.connectionName}</div>
                <h2>{entry.title}</h2>
                <p>{entry.text}</p>
                <Button variant="link" asChild className="px-0">
                  <Link to="/conexoes/$connection" params={{ connection: entry.connection }}>
                    Abrir explicação completa <ArrowUpRight />
                  </Link>
                </Button>
              </article>
            ))
          ) : (
            <div className="empty-state">
              <h2>Nenhum trecho encontrado.</h2>
              <p>Tente uma palavra mais curta ou pergunte à Sol de outro jeito.</p>
              <Button asChild>
                <Link
                  to="/sol"
                  onClick={() => {
                    if (query.trim()) savePendingQuestion(`Quero saber sobre: ${query.trim()}`);
                  }}
                >
                  Perguntar à Sol
                </Link>
              </Button>
            </div>
          )}
        </section>
      ) : (
        <>
          <section className="knowledge-topics" aria-label="Temas por Conexão">
            {connections.map((connection) => (
              <Link
                key={connection.id}
                to="/conexoes/$connection"
                params={{ connection: connection.id }}
                className="knowledge-topic"
              >
                <span>{connection.category}</span>
                <h2>{connection.name}</h2>
                <p>{connection.description}</p>
                <strong>
                  Explorar guia <ArrowUpRight />
                </strong>
              </Link>
            ))}
          </section>
          <p className="knowledge-count">
            {knowledgeEntries.length} trechos aprovados disponíveis para pesquisa.
          </p>
        </>
      )}
    </main>
  );
}
