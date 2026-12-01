import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { profile } from "../data/profile";
import { Headline, Kicker, Reveal } from "./ui";

const AREAS = [
  { id: "todas", label: "Todas" },
  { id: "ia", label: "Inteligência artificial" },
  { id: "prog", label: "Programação" },
  { id: "dados", label: "Dados e Office" },
  { id: "outras", label: "Segurança e sustentabilidade" },
];

/* Selo de cada instituição: cor e sigla (sem logos de terceiros). */
const SEAL = {
  Anthropic: { cls: "is-anthropic", mark: "A" },
  Microsoft: { cls: "is-microsoft", mark: "MS" },
  MTA: { cls: "is-microsoft", mark: "MTA" },
  "SENAI São Paulo": { cls: "is-senai", mark: "SP" },
  "TIC em Trilhas": { cls: "is-tic", mark: "TIC" },
};

const ease = [0.16, 1, 0.3, 1];

function Seal({ issuer }) {
  const s = SEAL[issuer] || { mark: issuer[0] };
  return (
    <span className="cert-seal" aria-hidden="true">
      <svg viewBox="0 0 64 64">
        <path d="M32 2 l6.2 5.4 8.1-1.4 3 7.6 7.6 3-1.4 8.1L61 32l-5.5 6.2 1.4 8.1-7.6 3-3 7.6-8.1-1.4L32 61l-6.2-5.5-8.1 1.4-3-7.6-7.6-3 1.4-8.1L3 32l5.5-6.2-1.4-8.1 7.6-3 3-7.6 8.1 1.4z" />
      </svg>
      <span>{s.mark}</span>
    </span>
  );
}

function Card({ c, featured, reducedMotion, i }) {
  const s = SEAL[c.issuer] || {};
  return (
    <motion.li
      layout={!reducedMotion}
      className={`cert ${s.cls || ""}${featured ? " is-featured" : ""}`}
      initial={reducedMotion ? false : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{
        duration: 0.5,
        delay: reducedMotion ? 0 : Math.min(i, 8) * 0.04,
        ease,
      }}
    >
      <div className="cert-top">
        <Seal issuer={c.issuer} />
        <div className="cert-meta">
          <span className="cert-issuer">{c.issuer}</span>
          <span className="cert-date">{c.date}</span>
        </div>
      </div>
      <p className="cert-label">certificado</p>
      <h3 className="cert-title">{c.title}</h3>
      {c.note && <p className="cert-note">{c.note}</p>}
      {(featured || c.url) && (
        <div className="cert-foot">
          {featured && (
            <span className="cert-to">
              concedido a <em>Gyovanna Blaustein</em>
            </span>
          )}
          {c.url && (
            <a
              className="cert-link"
              href={c.url}
              target="_blank"
              rel="noreferrer"
            >
              Ver credencial <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          )}
        </div>
      )}
    </motion.li>
  );
}

/* Certificações: as do LinkedIn, filtráveis por área.
   As da Anthropic ficam em destaque, como diplomas. */
export default function Certificates({ reducedMotion }) {
  const all = profile.certificates;
  const [area, setArea] = useState("todas");
  const list = area === "todas" ? all : all.filter((c) => c.area === area);
  const top = list.filter((c) => c.issuer === "Anthropic");
  const rest = list.filter((c) => c.issuer !== "Anthropic");
  const issuers = [...new Set(all.map((c) => c.issuer))];

  return (
    <section className="certs-band" id="certificados">
      <div className="certs section">
        <header className="certs-head">
          <div>
            <Kicker>
              certificações · {String(all.length).padStart(2, "0")}
            </Kicker>
            <Headline text="certificados" reducedMotion={reducedMotion} />
            <Reveal as="p" className="certs-lead" reducedMotion={reducedMotion}>
              Tudo que eu estudei desde 2025, do Python no SENAI às
              certificações de IA da Anthropic.
            </Reveal>
          </div>
          <Reveal as="dl" className="certs-stats" reducedMotion={reducedMotion}>
            <div>
              <dt>certificados</dt>
              <dd>{all.length}</dd>
            </div>
            <div>
              <dt>instituições</dt>
              <dd>{issuers.length}</dd>
            </div>
            <div>
              <dt>em IA</dt>
              <dd>{all.filter((c) => c.area === "ia").length}</dd>
            </div>
          </Reveal>
        </header>

        <div
          className="certs-filter"
          role="group"
          aria-label="Filtrar certificados por área"
        >
          {AREAS.map((a) => {
            const n =
              a.id === "todas"
                ? all.length
                : all.filter((c) => c.area === a.id).length;
            const on = area === a.id;
            return (
              <button
                key={a.id}
                className={on ? "is-on" : ""}
                aria-pressed={on}
                onClick={() => setArea(a.id)}
              >
                {on && (
                  <motion.span
                    layoutId="certs-pill"
                    className="certs-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="certs-filter-label">{a.label}</span>
                <span className="certs-filter-n">{n}</span>
              </button>
            );
          })}
        </div>

        {top.length > 0 && (
          <ul className="certs-featured">
            <AnimatePresence mode="popLayout" initial={false}>
              {top.map((c, i) => (
                <Card
                  key={c.title}
                  c={c}
                  featured
                  i={i}
                  reducedMotion={reducedMotion}
                />
              ))}
            </AnimatePresence>
          </ul>
        )}
        {rest.length > 0 && (
          <motion.ul className="certs-grid" layout={!reducedMotion}>
            <AnimatePresence mode="popLayout" initial={false}>
              {rest.map((c, i) => (
                <Card key={c.title} c={c} i={i} reducedMotion={reducedMotion} />
              ))}
            </AnimatePresence>
          </motion.ul>
        )}
      </div>
    </section>
  );
}
