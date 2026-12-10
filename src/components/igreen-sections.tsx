import { useState, type ReactNode } from "react";
import { Check, Play } from "lucide-react";

/* Blocos no estilo do igreenenergy.com.br.
   Todos usam só classes "ig-*" definidas no final do styles.css. */

export function SectionHeading({
  eyebrow,
  before,
  highlight,
  after,
  intro,
}: {
  eyebrow?: string;
  before: string;
  highlight?: string;
  after?: string;
  intro?: string;
}) {
  return (
    <div className="ig-heading">
      {eyebrow && <p className="ig-eyebrow">{eyebrow}</p>}
      <h2 className="ig-heading__title">
        {before}
        {highlight && <span className="ig-hl">{highlight}</span>}
        {after}
      </h2>
      {intro && <p className="ig-heading__intro">{intro}</p>}
    </div>
  );
}

/* Faixa de palavras rolando ("Economia • Mercado Livre de Energia • Tecnologia …") */
export function Marquee({ items }: { items: string[] }) {
  return (
    <div className="ig-marquee" aria-hidden="true">
      <div className="ig-marquee__track">
        {[...items, ...items].map((text, i) => (
          <span key={i}>{text}</span>
        ))}
      </div>
    </div>
  );
}

export type Stat = { prefix?: string; value: string; suffix?: string; label: string; note?: string };

/* "Números que mostram a nossa força": cantos em colchete + número verde grande */
export function StatsGrid({ stats }: { stats: Stat[] }) {
  return (
    <div className="ig-stats">
      {stats.map((s) => (
        <div className="ig-stat" key={s.label}>
          <p className="ig-stat__value">
            {s.prefix && <small>{s.prefix}</small>}
            <strong>{s.value}</strong>
            {s.suffix && <small>{s.suffix}</small>}
          </p>
          <p className="ig-stat__label">{s.label}</p>
          {s.note && <p className="ig-stat__note">{s.note}</p>}
        </div>
      ))}
    </div>
  );
}

export type TimelineItem = { year: string; title: string; text: string; image?: string; alt?: string };

/* Linha do tempo vertical com nós verdes; no desktop alterna esquerda/direita */
export function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <ol className="ig-timeline">
      {items.map((item) => (
        <li className="ig-timeline__item" key={item.year + item.title}>
          <span className="ig-timeline__node" aria-hidden="true">
            <Check size={14} strokeWidth={3} />
          </span>
          {item.image && (
            <div className="ig-duotone ig-timeline__media">
              <img src={item.image} alt={item.alt ?? ""} loading="lazy" />
            </div>
          )}
          <p className="ig-timeline__year">{item.year}</p>
          <h3 className="ig-timeline__title">{item.title}</h3>
          <p className="ig-timeline__text">{item.text}</p>
        </li>
      ))}
    </ol>
  );
}

/* Card de solução: [ TAG ], imagem, título, texto, lista com "+" */
export function SolutionCard({
  tag,
  title,
  text,
  bullets,
  image,
  alt,
  action,
}: {
  tag: string;
  title: string;
  text: string;
  bullets: string[];
  image?: string;
  alt?: string;
  action?: ReactNode;
}) {
  return (
    <article className="ig-solution">
      <p className="ig-tag">[ {tag} ]</p>
      {image && (
        <div className="ig-solution__media">
          <img src={image} alt={alt ?? ""} loading="lazy" />
        </div>
      )}
      <h3 className="ig-solution__title">{title}</h3>
      <p className="ig-solution__text">{text}</p>
      <ul className="ig-list">
        {bullets.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>
      {action}
    </article>
  );
}

/* Vídeo institucional: cartão com botão de play; só carrega o YouTube depois do clique */
export function PresentationVideo({ videoId, caption }: { videoId: string; caption?: string }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="ig-hero-video">
      {playing ? (
        <div className="ig-video">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
            title="Vídeo institucional da iGreen"
            allow="autoplay; accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      ) : (
        <button
          type="button"
          className="ig-hero-video__btn"
          style={{ backgroundImage: `url(https://i.ytimg.com/vi/${videoId}/hqdefault.jpg)` }}
          onClick={() => setPlaying(true)}
          aria-label="Assistir ao vídeo institucional da iGreen"
        >
          <span className="ig-hero-video__play">
            <Play size={22} fill="currentColor" />
          </span>
        </button>
      )}
      {caption && <p className="ig-hero-video__caption">{caption}</p>}
    </div>
  );
}
