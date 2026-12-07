import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { useServerFn } from "@tanstack/react-start";
import {
  ArrowRight,
  ArrowUpRight,
  Leaf,
  ShieldCheck,
  Zap,
  Check,
  Sparkles,
  MessageCircle,
  Sun,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ConnectionCards } from "@/components/connections";
import { recordEvent } from "@/lib/metrics.functions";
import { pageHead } from "@/lib/metadata";
import { whatsappUrl } from "@/lib/contact";
import farm from "@/assets/solar-farm.png.asset.json";
export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Conexões para o seu dia a dia",
      "Conheça as sete Conexões iGreen: energia solar, mobilidade, seguros e telecom. Encontre a solução para você.",
    ),
  component: Index,
});
function Index() {
  const record = useServerFn(recordEvent);
  useEffect(() => {
    void record({
      data: {
        event_type: "visit",
        connection: null,
        source:
          new URLSearchParams(window.location.search).get("origem") === "qr" ? "qr" : "direct",
      },
    }).catch(() => {});
  }, [record]);
  return (
    <>
      <section className="hero">
        <img
          className="hero-image"
          src={farm.url}
          alt="Painéis de uma fazenda solar entre colinas verdes"
        />
        <div className="hero-content page-width">
          <div className="eyebrow">
            <Leaf size={15} /> Mais economia. Mais possibilidades.
          </div>
          <h1>
            iGreen Energy.
            <br />
            Uma conexão com
            <br />
            um <em>futuro melhor.</em>
          </h1>
          <p className="hero-description">
            Entenda sua conta, descubra novas possibilidades e escolha com tranquilidade. Cada
            detalhe explicado, com atendimento sempre por perto.
          </p>
          <div className="hero-actions">
            <Button variant="hero" size="lg" asChild>
              <Link to="/conexoes/$connection" params={{ connection: "green" }}>
                Quero economizar <ArrowUpRight />
              </Link>
            </Button>
            <Button variant="heroOutline" size="lg" asChild>
              <Link to="/encontre-sua-conexao">
                Encontrar minha Conexão <ArrowRight />
              </Link>
            </Button>
          </div>
          <div className="hero-note">
            <ShieldCheck size={15} /> Energia por assinatura sem instalar placas ou fazer obras.
          </div>
        </div>
      </section>
      <div className="trust-band">
        <div className="page-width trust-inner">
          <div className="trust-item">
            <Leaf />
            <div>
              <strong>Energia de fonte renovável</strong>
              <small>Uma escolha que faz a diferença</small>
            </div>
          </div>
          <div className="trust-item">
            <Zap />
            <div>
              <strong>7 Conexões, muitas possibilidades</strong>
              <small>Soluções para você e seu negócio</small>
            </div>
          </div>
          <div className="trust-item">
            <ShieldCheck />
            <div>
              <strong>Informação para decidir</strong>
              <small>Clareza em cada etapa da contratação</small>
            </div>
          </div>
        </div>
      </div>
      <section className="section page-width">
        <div className="section-head">
          <div>
            <div className="eyebrow text-primary">
              <Sparkles size={14} /> Um mundo de conexões
            </div>
            <h2 className="section-title">O que faz sentido para você?</h2>
            <p className="section-intro">
              Da conta de luz ao plano de celular, existe uma Conexão para o seu momento.
            </p>
          </div>
          <Button variant="link" asChild>
            <Link to="/conexoes">
              Explorar todas as Conexões <ArrowRight />
            </Link>
          </Button>
        </div>
        <ConnectionCards />
      </section>
      <section className="help-section">
        <div className="page-width help-inner">
          <div>
            <div className="eyebrow text-primary">Conte com a gente</div>
            <h2>Você não precisa decidir sozinho.</h2>
            <p>
              A Sol explica os detalhes. O licenciado conversa com você e ajuda nos próximos passos.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button size="lg" asChild>
              <Link to="/sol">
                <Sun />
                Conversar com a Sol
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href={whatsappUrl()} target="_blank" rel="noreferrer">
                <MessageCircle />
                Falar com uma pessoa
              </a>
            </Button>
          </div>
        </div>
      </section>
      <section className="section soft-band">
        <div className="page-width">
          <div className="eyebrow text-primary">
            <Check size={14} /> Simples do começo ao fim
          </div>
          <h2 className="section-title">Seu próximo passo é mais fácil.</h2>
          <div className="steps">
            <div>
              <div className="step-num">01 / DESCUBRA</div>
              <h3>Encontre sua Conexão</h3>
              <p>
                Conheça as soluções e escolha a que combina com sua casa, sua rotina ou seu negócio.
              </p>
            </div>
            <div>
              <div className="step-num">02 / ENTENDA</div>
              <h3>Decida com informação</h3>
              <p>Confira como funciona, as condições e o que você precisa para contratar.</p>
            </div>
            <div>
              <div className="step-num">03 / CONECTE-SE</div>
              <h3>Comece pelo canal oficial</h3>
              <p>
                Na Green, o cadastro segue pelo link oficial do licenciado. As outras Conexões têm
                processos próprios.
              </p>
            </div>
          </div>
          <Button variant="link" asChild className="mt-7 px-0">
            <Link to="/como-funciona">
              Entender a energia por assinatura <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
