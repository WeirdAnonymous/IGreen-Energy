import { getPageContext, savePendingQuestion } from "@/lib/sol-pending";
import { connections } from "@/lib/connections";
import { useEffect, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { Menu, X, ArrowUpRight, MessageCircle, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { whatsappTextUrl, whatsappUrl } from "@/lib/contact";
import { disclaimer } from "@/lib/connections";

const navItems = [
  { to: "/conexoes", label: "Nossas Conexões" },
  { to: "/como-funciona", label: "Como funciona" },
  { to: "/comparar", label: "Comparar" },
  { to: "/simulador", label: "Simular" },
  { to: "/conhecimento", label: "Buscar" },
  { to: "/sol", label: "Sol" },
] as const;

const mobileItems = [
  { to: "/conexoes", label: "Nossas Conexões" },
  { to: "/como-funciona", label: "Como funciona" },
  { to: "/duvidas", label: "Dúvidas frequentes" },
  { to: "/comparar", label: "Comparar Conexões" },
  { to: "/simulador", label: "Simulador ilustrativo" },
  { to: "/conhecimento", label: "Buscar nos guias" },
  { to: "/encontre-sua-conexao", label: "Encontrar minha Conexão" },
  { to: "/sol", label: "Conversar com a Sol" },
  { to: "/contato", label: "Contato" },
] as const;

const footerLinks = [
  { to: "/conexoes", label: "Nossas Conexões" },
  { to: "/como-funciona", label: "Como funciona" },
  { to: "/duvidas", label: "Dúvidas frequentes" },
  { to: "/comparar", label: "Comparar Conexões" },
  { to: "/simulador", label: "Simulador ilustrativo" },
  { to: "/sol", label: "Falar com a Sol" },
  { to: "/contato", label: "Contato" },
  { to: "/privacidade", label: "Política de Privacidade" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  // fecha o menu do celular sempre que a página muda
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <header className="ig-header">
      <div className="ig-header__inner page-width">
        <Link to="/" className="ig-header__brand" aria-label="iGreen Energy início">
          <img className="official-logo" src="/images/igreen-wordmark.png" alt="iGreen Energy" />
        </Link>

        <nav className="ig-nav" aria-label="Navegação principal">
          {navItems.map((item) => (
            <Link key={item.to} to={item.to} className="ig-nav__link">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ig-header__actions">
          <Button asChild variant="outline" className="ig-pill">
            <Link to="/conexoes/$connection" params={{ connection: "green" }}>
              <span className="hidden sm:inline">Quero economizar</span>
              <span className="sm:hidden">Economizar</span>
              <ArrowUpRight />
            </Link>
          </Button>
          <button
            type="button"
            className="ig-burger"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="page-width">
          <nav className="ig-mobile-menu" aria-label="Menu celular">
            {mobileItems.map((item) => (
              <Link key={item.to} to={item.to}>
                {item.label}
              </Link>
            ))}
            <a
              className="ig-mobile-menu__cta"
              href={whatsappUrl()}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={18} /> Falar no WhatsApp
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

export function SiteFooter() {
  const location = useLocation();
  // encolhe os botões flutuantes enquanto a pessoa rola a tela
  const [scrolling, setScrolling] = useState(false);
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const onScroll = () => {
      setScrolling(true);
      clearTimeout(timer);
      timer = setTimeout(() => setScrolling(false), 900);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
  // nas páginas de Conexão, os botões flutuantes já levam o assunto
  const topic = connections.find(
    (c) =>
      location.pathname === `/conexoes/${c.id}` ||
      (c.id === "green" && location.pathname === "/como-funciona"),
  );
  // a Sol é uma tela própria de atendimento: sem rodapé do site
  if (location.pathname.startsWith("/sol")) return null;
  return (
    <footer className="ig-footer">
      <div className="ig-footer__globe" aria-hidden="true" />
      <div className="page-width ig-footer__inner">
        <div className="ig-footer__brand">
          <Link to="/" aria-label="iGreen Energy início">
            <img className="official-logo" src="/images/igreen-wordmark.png" alt="iGreen Energy" />
          </Link>
          <p className="ig-footer__lead">Conectando você a novas possibilidades.</p>
          <p className="ig-footer__text">
            Fale com a <span className="ig-hl">equipe de atendimento</span> e tire suas dúvidas
            sobre cada Conexão.
          </p>
        </div>

        <div className="ig-links">
          <p className="ig-links__title">Links importantes</p>
          <ol>
            {footerLinks.map((item, i) => (
              <li key={item.to}>
                <Link to={item.to}>
                  <span className="ig-links__n">{String(i + 1).padStart(3, "0")}.</span>
                  <span className="ig-links__t">{item.label}</span>
                  <ArrowUpRight size={15} />
                </Link>
              </li>
            ))}
            <li>
              <a href={whatsappUrl()} target="_blank" rel="noreferrer">
                <span className="ig-links__n">{String(footerLinks.length + 1).padStart(3, "0")}.</span>
                <span className="ig-links__t">WhatsApp de atendimento</span>
                <ArrowUpRight size={15} />
              </a>
            </li>
          </ol>
        </div>
      </div>

      <div className="page-width ig-footer__legal">
        <p>
          {disclaimer}
          <br />
          Apresentação informativa independente para clientes iGreen.
        </p>
      </div>

      {!location.pathname.startsWith("/sol") && (
        <div className={scrolling ? "support-dock is-scrolling" : "support-dock"}>
          <Button variant="outline" asChild>
            <a
              href={whatsappUrl(topic?.name)}
              onClick={(event) => {
                const context = getPageContext();
                if (context) event.currentTarget.href = whatsappTextUrl(context.message);
              }}
              target="_blank"
              rel="noreferrer"
              aria-label="Falar com a equipe iGreen no WhatsApp"
            >
              <MessageCircle />
              <span>WhatsApp</span>
            </a>
          </Button>
          <Button asChild>
            <Link
              to="/sol"
              onClick={() => {
                const question =
                  getPageContext()?.question ??
                  (topic ? `Como funciona a Conexão ${topic.name}?` : null);
                if (question) savePendingQuestion(question);
              }}
            >
              <Sun />
              <span>Falar com a Sol</span>
            </Link>
          </Button>
        </div>
      )}
    </footer>
  );
}
