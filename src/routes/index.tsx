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
import {
  Marquee,
  PresentationVideo,
  SectionHeading,
  StatsGrid,
  Timeline,
} from "@/components/igreen-sections";
import { presentationVideoId } from "@/lib/connections";
import { recordEvent } from "@/lib/metrics.functions";
import { pageHead } from "@/lib/metadata";
import { whatsappUrl } from "@/lib/contact";
export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Conexões para o seu dia a dia",
      "Conheça as Conexões iGreen e o aplicativo iGreen Club, com benefícios e Telemedicina opcional. Encontre a solução para você.",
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
          src="/images/solar-farm.png"
          alt="Painéis de uma fazenda solar entre colinas verdes"
        />
        <div className="hero-content page-width">
          <div className="eyebrow">
            <Leaf size={15} /> Mais economia. Mais possibilidades.
          </div>
          <h1>
            iGreen Energy.
            <br />
            Economia na luz,
            <br />
            energia solar <em>e mais.</em>
          </h1>
          <p className="hero-description">
            Desconto na conta de luz, usina solar, economia de água, carro elétrico, seguro e plano
            de celular. Entenda cada opção e escolha com tranquilidade.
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
          <PresentationVideo videoId={presentationVideoId} caption="Assista ao vídeo institucional" />
          <div className="hero-note">
            <ShieldCheck size={15} /> Energia por assinatura sem instalar placas ou fazer obras.
          </div>
        </div>
      </section>
      <Marquee
        items={[
          "Energia por assinatura",
          "Solar",
          "Placas",
          "Mercado Livre de Energia",
          "Economia de água",
          "Mobilidade",
          "Seguros",
          "Telecom",
          "Informação para decidir",
        ]}
      />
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
              <strong>8 Conexões + iGreen Club</strong>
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
      <section className="section page-width">
        <SectionHeading
          eyebrow="Em resumo"
          before="Números que ajudam a "
          highlight="decidir"
          intro="Referências das Conexões, explicadas com clareza. A sua proposta é o que vale."
        />
        <StatsGrid
          stats={[
            { value: "8", label: "Conexões iGreen", note: "Energia, água, mobilidade, seguros e telecom." },
            {
              prefix: "até",
              value: "14",
              suffix: "%",
              label: "de desconto de referência na Conexão Green",
              note: "Acima de 1.000 kWh. Vale o percentual da sua proposta.",
            },
            {
              prefix: "até",
              value: "120",
              suffix: "dias",
              label: "para os créditos da Conexão Green começarem",
              note: "Conforme a distribuidora.",
            },
            {
              prefix: "até",
              value: "30",
              suffix: "%",
              label: "de economia na conta de água com o Aqua",
              note: "Sem percentual mínimo garantido; depende da rede e do consumo.",
            },
            {
              prefix: "até",
              value: "3.500",
              suffix: "kWh",
              label: "de geração na Conexão Solar",
              note: "A partir de 300 kWh.",
            },
            {
              prefix: "até",
              value: "12",
              suffix: "anos",
              label: "de contrato na Conexão Solar",
              note: "Contratos de 6, 8, 10 ou 12 anos.",
            },
          ]}
        />
      </section>
      <section className="help-section">
        <div className="page-width help-inner">
          <div>
            <div className="eyebrow text-primary">Conte com a gente</div>
            <h2>Você não precisa decidir sozinho.</h2>
            <p>
              A Sol explica os detalhes. Nossa equipe de atendimento pode ajudar com os próximos passos.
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
          <div className="ig-timeline-wrap">
            <Timeline
              items={[
                {
                  year: "01",
                  title: "Descubra: encontre sua Conexão",
                  text: "Conheça as soluções e escolha a que combina com sua casa, sua rotina ou seu negócio.",
                },
                {
                  year: "02",
                  title: "Entenda: decida com informação",
                  text: "Confira como funciona, as condições e o que você precisa para contratar.",
                },
                {
                  year: "03",
                  title: "Conecte-se: comece pelo canal oficial",
                  text: "Na Conexão Green, você pode iniciar pelo cadastro oficial. As outras soluções têm processos próprios, explicados em cada página.",
                },
              ]}
            />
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
