import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, MessageCircle, Sun } from "lucide-react";
import { pageHead } from "@/lib/metadata";
import { whatsappUrl } from "@/lib/contact";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/contato")({
  head: () =>
    pageHead(
      "Fale com a Sol ou com o licenciado",
      "Escolha entre conversar com a Sol ou falar diretamente com o licenciado iGreen pelo WhatsApp.",
    ),
  component: Contact,
});

function Contact() {
  return (
    <main className="content-page page-width">
      <div className="feature-heading">
        <div className="eyebrow text-primary">Atendimento sem pressão</div>
        <h1>Converse do jeito que for melhor para você.</h1>
        <p>
          Tire dúvidas com a Sol a qualquer hora ou fale diretamente com o licenciado. Nenhuma
          conversa é enviada ao WhatsApp automaticamente.
        </p>
      </div>
      <div className="contact-options">
        <article>
          <div className="sol-avatar">
            <Sun />
          </div>
          <h2>Conversar com a Sol</h2>
          <p>
            Compare opções, peça explicações simples ou detalhadas e retome suas conversas neste
            navegador. Não envie documentos nem dados bancários.
          </p>
          <Button size="lg" asChild>
            <Link to="/sol">
              Abrir atendimento <ArrowUpRight />
            </Link>
          </Button>
        </article>
        <article>
          <div className="contact-icon">
            <MessageCircle />
          </div>
          <h2>Falar com uma pessoa</h2>
          <p>
            Converse diretamente com o licenciado pelo WhatsApp <strong>(51) 98439-4480</strong>.
            Você decide quais informações compartilhar no aplicativo.
          </p>
          <Button size="lg" variant="outline" asChild>
            <a href={whatsappUrl()} target="_blank" rel="noreferrer">
              Abrir WhatsApp <ArrowUpRight />
            </a>
          </Button>
        </article>
      </div>
    </main>
  );
}
