import { savePendingQuestion } from "@/lib/sol-pending";
import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { useServerFn } from "@tanstack/react-start";
import { ArrowLeft, ArrowUpRight, MessageCircle, Check } from "lucide-react";
import {
  connections,
  disclaimer,
  greenRegistrationUrl,
} from "@/lib/connections";
import { pageHead } from "@/lib/metadata";
import { recordEvent } from "@/lib/metrics.functions";
import { whatsappUrl } from "@/lib/contact";
import { Button } from "@/components/ui/button";
import { icons } from "@/components/connections";
import { GuideContent, GuideMenu } from "@/components/guide-content";
import { ShareButton } from "@/components/share-button";
export const Route = createFileRoute("/conexoes/$connection")({
  loader: ({ params }) => {
    const c = connections.find((c) => c.id === params.connection);
    if (!c) throw notFound();
    return c;
  },
  head: ({ loaderData }) =>
    pageHead(
      loaderData ? (loaderData.id === "club" ? "iGreen Club" : `Conexão ${loaderData.name}`) : "Página indisponível",
      loaderData?.description ?? "Encontre uma Conexão iGreen.",
    ),
  component: Connection,
});
function Connection() {
  const c = Route.useLoaderData();
  const Icon = icons[c.id];
  const record = useServerFn(recordEvent);
  useEffect(() => {
    void record({
      data: { event_type: "connection_view", connection: c.id, source: "direct" },
    }).catch(() => {});
  }, [c.id, record]);
  const askSol = () =>
    savePendingQuestion(
      c.id === "club" ? "Como funciona o iGreen Club e o Club+ com Telemedicina?" : `Como funciona a Conexão ${c.name}? O que preciso saber antes de contratar?`,
    );
  function track() {
    void record({ data: { event_type: "interest", connection: c.id, source: "direct" } }).catch(
      () => {},
    );
  }
  return (
    <main>
      <section className="connection-heading">
        <div className="page-width">
          <Button variant="link" asChild className="px-0 mb-6">
            <Link to="/conexoes">
              <ArrowLeft />
              Todas as Conexões
            </Link>
          </Button>
          <div className={`connection-icon ${c.id}`}>
            <Icon />
          </div>
          <div className="eyebrow text-primary">{c.category}</div>
          <h1>{c.id === "club" ? "iGreen Club" : `Conexão ${c.name}`}</h1>
          <p>{c.intro}</p>
          <div className="flex flex-wrap gap-3 mt-7">
            <Button size="lg" asChild>
              {c.id === "green" && greenRegistrationUrl ? (
                <a href={greenRegistrationUrl} onClick={track} target="_blank" rel="noreferrer">
                  Iniciar cadastro oficial
                  <ArrowUpRight />
                </a>
              ) : (
                <Link
                  to="/sol"
                  onClick={() => {
                    askSol();
                    track();
                  }}
                >
                  Falar com a Sol
                  <ArrowUpRight />
                </Link>
              )}
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href={whatsappUrl(c.name)} target="_blank" rel="noreferrer">
                <MessageCircle />
                Tirar dúvidas sobre o serviço
              </a>
            </Button>
            <ShareButton title={`${c.id === "club" ? "iGreen Club" : `Conexão ${c.name}`} | iGreen Energy`} />
          </div>
        </div>
      </section>
      <div className="page-width guide-layout">
        <aside className="guide-aside">
          <p className="eyebrow text-primary">Antes de decidir</p>
          <h2>Entenda cada detalhe.</h2>
          <p>Confira quem pode contratar, como funciona a cobrança e quais cuidados tomar.</p>
          <Button variant="outline" asChild>
            <Link to="/sol" onClick={askSol}>
              Conversar com a Sol
            </Link>
          </Button>
        </aside>
        <article className="guide-article">
          <div className="summary-facts">
            <h2>Em poucas palavras</h2>
            <ul className="article-list">
              {c.facts.map((f) => (
                <li key={f}>
                  <Check />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <h2 className="guide-main-title">Tudo o que você precisa saber</h2>
          <GuideMenu connection={c.id} />
          <GuideContent connection={c.id} />
          <div className="human-band">
            <h3>Ainda ficou alguma dúvida?</h3>
            <p>Converse com a equipe de atendimento para esclarecer qualquer dúvida antes de contratar.</p>
            <Button asChild>
              <a href={whatsappUrl(c.name)} target="_blank" rel="noreferrer">
                <MessageCircle />
                Falar no WhatsApp
              </a>
            </Button>
          </div>
          <p className="fine-print mt-8">{disclaimer}</p>
        </article>
      </div>
    </main>
  );
}
