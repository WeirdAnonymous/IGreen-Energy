import { useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { Menu, X, ArrowUpRight, MessageCircle, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/igreen-wordmark.png.asset.json";
import { whatsappUrl } from "@/lib/contact";
import { disclaimer } from "@/lib/connections";
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="border-b border-border bg-background">
      <div className="site-header page-width">
        <Link to="/" className="brand" aria-label="iGreen Energy início">
          <img className="official-logo" src={logo.url} alt="iGreen Energy" />
        </Link>
        <nav className="desktop-nav flex items-center gap-8" aria-label="Navegação principal">
          <Link className="nav-link" to="/conexoes">
            Nossas Conexões
          </Link>
          <Link className="nav-link" to="/como-funciona">
            Como funciona
          </Link>
          <Link className="nav-link" to="/comparar">
            Comparar
          </Link>
          <Link className="nav-link" to="/simulador">
            Simular
          </Link>
          <Link className="nav-link" to="/conhecimento">
            Buscar
          </Link>
          <Link className="nav-link" to="/sol">
            Sol
          </Link>
        </nav>
        <div className="flex items-center gap-2">
          <Button asChild className="hidden sm:inline-flex" size="lg">
            <Link to="/conexoes/$connection" params={{ connection: "green" }}>
              Quero economizar <ArrowUpRight />
            </Link>
          </Button>
          <Button
            className="mobile-nav"
            variant="ghost"
            size="icon"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>
      {open && (
        <nav
          className="page-width flex flex-col gap-5 pb-6"
          aria-label="Menu celular"
          onClick={() => setOpen(false)}
        >
          <Link to="/conexoes">Nossas Conexões</Link>
          <Link to="/como-funciona">Como funciona</Link>
          <Link to="/duvidas">Dúvidas frequentes</Link>
          <Link to="/comparar">Comparar Conexões</Link>
          <Link to="/simulador">Simulador ilustrativo</Link>
          <Link to="/conhecimento">Buscar nos guias</Link>
          <Link to="/encontre-sua-conexao">Encontrar minha Conexão</Link>
          <Link to="/sol">Conversar com a Sol</Link>
          <Link to="/contato">Contato</Link>
          <a href={whatsappUrl()} target="_blank" rel="noreferrer">
            Falar no WhatsApp
          </a>
        </nav>
      )}
    </header>
  );
}
export function SiteFooter() {
  const location = useLocation();
  return (
    <footer className="site-footer">
      <div className="page-width footer-inner">
        <div>
          <Link to="/" className="brand text-xl">
            <img className="official-logo" src={logo.url} alt="iGreen Energy" />
          </Link>
          <p className="fine-print mt-3">Conectando você a novas possibilidades.</p>
        </div>
        <p className="fine-print">
          {disclaimer}
          <br />
          Apresentação independente para atendimento por licenciado.{" "}
          <Link to="/contato" className="underline">
            Contato
          </Link>{" "}
          ·{" "}
          <Link to="/privacidade" className="underline">
            Privacidade
          </Link>
        </p>
      </div>
      {!location.pathname.startsWith("/sol") && (
        <div className="support-dock">
          <Button variant="outline" asChild>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noreferrer"
              aria-label="Falar com o licenciado no WhatsApp"
            >
              <MessageCircle />
              <span>WhatsApp</span>
            </a>
          </Button>
          <Button asChild>
            <Link to="/sol">
              <Sun />
              <span>Falar com a Sol</span>
            </Link>
          </Button>
        </div>
      )}
    </footer>
  );
}
