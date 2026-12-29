import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import {
  Leaf,
  Sun,
  Building2,
  PlugZap,
  ShieldCheck,
  Smartphone,
  Droplets,
  HeartPulse,
  ArrowLeft,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ConnectionCards } from "@/components/connections";
import { recommend } from "@/lib/connections";
import { recordEvent } from "@/lib/metrics.functions";
import { pageHead } from "@/lib/metadata";
export const Route = createFileRoute("/encontre-sua-conexao")({
  head: () =>
    pageHead(
      "Encontre sua Conexão",
      "Escolha o seu objetivo e descubra quais soluções iGreen podem fazer sentido para você.",
    ),
  component: Quiz,
});
const goals = [
  { id: "save", label: "Pagar menos na luz, sem instalar nada", icon: Leaf },
  { id: "own", label: "Gerar minha própria energia solar", icon: Sun },
  {
    id: "business",
    label: "Comprar energia para minha empresa de média ou alta tensão",
    icon: Building2,
  },
  { id: "car", label: "Recarregar um elétrico ou ter um eletroposto", icon: PlugZap },
  { id: "protect", label: "Proteger meu carro ou minha moto", icon: ShieldCheck },
  { id: "phone", label: "Trocar meu plano de celular", icon: Smartphone },
  { id: "water", label: "Pagar menos na conta de água", icon: Droplets },
  { id: "benefits", label: "Ter descontos e conhecer a Telemedicina", icon: HeartPulse },
];
function Quiz() {
  const [goal, setGoal] = useState<string | null>(null);
  const record = useServerFn(recordEvent);
  function choose(id: string) {
    setGoal(id);
    for (const connection of recommend(id)) {
      void record({ data: { event_type: "quiz_result", connection, source: "direct" } }).catch(
        () => {},
      );
    }
  }
  return (
    <main className="content-page page-width">
      <div className="eyebrow text-primary">Sua necessidade, sua Conexão</div>
      <h1 className="mt-4">
        {goal ? "Estas Conexões podem ser para você." : "O que você procura hoje?"}
      </h1>
      <p className="section-intro">
        {goal
          ? "Confira as condições de cada solução antes de decidir. A disponibilidade depende da análise do seu perfil."
          : "Escolha o objetivo que mais combina com o seu momento."}
      </p>
      {goal ? (
        <>
          <div className="mt-8">
            <ConnectionCards ids={recommend(goal)} quiz={false} />
          </div>
          <Button variant="link" onClick={() => setGoal(null)} className="mt-6 px-0">
            <ArrowLeft /> Escolher outro objetivo
          </Button>
        </>
      ) : (
        <div className="quiz-options prose-width">
          {goals.map((g) => (
            <Button
              key={g.id}
              variant="outline"
              className="quiz-option"
              onClick={() => choose(g.id)}
            >
              <g.icon className="text-primary" />
              {g.label}
            </Button>
          ))}
        </div>
      )}
    </main>
  );
}
