import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Leaf,
  Sun,
  PanelsTopLeft,
  Building2,
  PlugZap,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Droplets,
  Gift,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { connections, type ConnectionId } from "@/lib/connections";
export const icons = {
  green: Leaf,
  solar: Sun,
  placas: PanelsTopLeft,
  livre: Building2,
  mob: PlugZap,
  seguros: ShieldCheck,
  telecom: Smartphone,
  aqua: Droplets,
  club: Gift,
};
export function ConnectionCards({ ids, quiz = true }: { ids?: ConnectionId[]; quiz?: boolean }) {
  return (
    <div className="connection-grid">
      {connections
        .filter((c) => !ids || ids.includes(c.id))
        .map((c) => {
          const Icon = icons[c.id];
          return (
            <Link
              key={c.id}
              to="/conexoes/$connection"
              params={{ connection: c.id }}
              className={`connection-card ${c.id === "green" ? "featured" : ""}`}
            >
              <p className="ig-tag">[ {c.category} ]</p>
              <div className={`connection-icon ${c.id}`}>
                <Icon size={23} />
              </div>
              <h3>{c.name}</h3>
              <p>{c.description}</p>
              <div className="card-bottom">
                <span>{c.tag}</span>
                <ArrowRight />
              </div>
            </Link>
          );
        })}
      {quiz && (
        <div className="quiz-promo">
          <Sparkles size={26} />
          <h3>
            Qual é a sua
            <br />
            Conexão?
          </h3>
          <p>Encontre a solução que faz sentido para o seu momento.</p>
          <Button variant="hero" asChild className="mt-auto">
            <Link to="/encontre-sua-conexao">
              Descobrir a minha <ArrowRight />
            </Link>
          </Button>
        </div>
      )}
    </div>
  );
}
