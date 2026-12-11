import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { pageHead } from "@/lib/metadata";
export const Route = createFileRoute("/como-funciona")({
  head: () =>
    pageHead(
      "Como funciona",
      "Entenda os créditos de energia solar da Conexão Green, a distribuidora e o cadastro oficial.",
    ),
  component: How,
});
function How() {
  return (
    <main className="content-page page-width">
      <div className="prose-width">
        <div className="eyebrow text-primary">Energia por assinatura</div>
        <h1 className="mt-4">
          A mesma energia.
          <br />
          Uma nova forma de economizar.
        </h1>
        <p className="article-p">
          Na Conexão Green, você não precisa colocar placas no seu imóvel. A iGreen administra
          fazendas solares e os créditos de energia produzidos são destinados à sua unidade
          consumidora.
        </p>
        <div className="steps">
          <div>
            <div className="step-num">01 / GERAÇÃO</div>
            <h3>O sol gera energia</h3>
            <p>Fazendas solares produzem energia renovável e a injetam na rede elétrica.</p>
          </div>
          <div>
            <div className="step-num">02 / COMPENSAÇÃO</div>
            <h3>Você recebe créditos</h3>
            <p>
              Os créditos compensam parte do consumo da sua unidade, conforme a proposta e a
              disponibilidade regional.
            </p>
          </div>
          <div>
            <div className="step-num">03 / ECONOMIA</div>
            <h3>O desconto aparece</h3>
            <p>Após a injeção dos créditos, você recebe o desconto nas condições contratadas.</p>
          </div>
        </div>
        <h2>O que continua igual?</h2>
        <ul className="article-list">
          {[
            "A distribuidora e a rede que levam energia até você.",
            "As instalações da sua casa ou empresa: nenhuma obra é necessária para a Conexão Green.",
            "O pagamento das taxas obrigatórias, impostos e eventual consumo excedente à distribuidora.",
          ].map((t) => (
            <li key={t}>
              <Check />
              {t}
            </li>
          ))}
        </ul>
        <div className="notice">
          O prazo de início varia por distribuidora e pode chegar a 120 dias. O percentual de
          desconto não é igual para todos. Confira a proposta antes de assinar.
        </div>
        <Button className="mt-7" size="lg" asChild>
          <Link to="/conexoes/$connection" params={{ connection: "green" }}>
            Conhecer a Conexão Green <ArrowUpRight />
          </Link>
        </Button>
      </div>
    </main>
  );
}
