import { useCallback, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, MoveHorizontal } from 'lucide-react'
import { profile } from '../data/profile'
import { Headline, Kicker, Reveal } from './ui'

/* Antes e depois: arraste a alça para comparar o wireframe com a tela final. */
function Compare({ screen }) {
  const box = useRef(null)
  const [pos, setPos] = useState(50)
  const drag = useRef(false)

  const move = useCallback((clientX) => {
    const r = box.current.getBoundingClientRect()
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)))
  }, [])

  return (
    <div
      ref={box}
      className={`cmp${screen.mobile ? ' is-mobile' : ''}`}
      style={{ aspectRatio: screen.ratio, '--pos': `${pos}%` }}
      onPointerDown={(e) => {
        drag.current = true
        e.currentTarget.setPointerCapture(e.pointerId)
        move(e.clientX)
      }}
      onPointerMove={(e) => drag.current && move(e.clientX)}
      onPointerUp={() => (drag.current = false)}
      onPointerCancel={() => (drag.current = false)}
      data-cursor="arrastar"
    >
      <img className="cmp-img" src={screen.alta} alt={`GlowCare, tela ${screen.label} em alta fidelidade`} draggable="false" loading="lazy" />
      <img className="cmp-img cmp-low" src={screen.baixa} alt={`GlowCare, tela ${screen.label} em baixa fidelidade (wireframe)`} draggable="false" loading="lazy" />
      <span className="cmp-tag is-low">baixa fidelidade</span>
      <span className="cmp-tag is-high">alta fidelidade</span>
      <span className="cmp-line" aria-hidden="true" />
      <input
        className="cmp-range"
        type="range"
        min="0"
        max="100"
        value={Math.round(pos)}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label="Comparar baixa e alta fidelidade"
      />
      <span className="cmp-knob" aria-hidden="true">
        <MoveHorizontal size={18} />
      </span>
    </div>
  )
}

export default function FigmaWork({ reducedMotion }) {
  const { glow, others } = profile.figma
  const [sid, setSid] = useState(glow.screens[0].id)
  const screen = glow.screens.find((s) => s.id === sid)
  const [rist, habga] = others

  return (
    <section className="figma section" id="figma">
      <header className="figma-head">
        <div>
          <Kicker>design de interfaces · figma</Kicker>
          <Headline text="do figma" reducedMotion={reducedMotion} />
        </div>
        <Reveal as="p" className="figma-lead" reducedMotion={reducedMotion}>
          Antes do código vem o desenho. Aqui estão projetos que eu fiz no Figma, do wireframe em baixa fidelidade até a tela final em alta.
        </Reveal>
      </header>

      {/* GlowCare: baixa x alta fidelidade */}
      <Reveal className="figma-glow" reducedMotion={reducedMotion}>
        <div className="figma-glow-info">
          <p className="figma-kind">{glow.kind}</p>
          <h3 className="figma-name">
            {glow.name}
            <span className="dot">.</span>
          </h3>
          <p className="figma-text">{glow.text}</p>
          <div className="figma-tabs" role="group" aria-label="Escolher tela">
            {glow.screens.map((s) => (
              <button key={s.id} className={s.id === sid ? 'is-on' : ''} aria-pressed={s.id === sid} onClick={() => setSid(s.id)}>
                {s.id === sid && <motion.span layoutId="figma-tab" className="figma-tab-pill" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
                <span>{s.label}</span>
              </button>
            ))}
          </div>
          <p className="figma-hint">
            <MoveHorizontal size={16} aria-hidden="true" /> Arraste a alça sobre a tela para comparar.
          </p>
          <a className="btn figma-btn" href={glow.url} target="_blank" rel="noreferrer" data-magnetic>
            Abrir no Figma <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
        <div className="figma-glow-stage">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={screen.id}
              className="figma-glow-frame"
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
            >
              <Compare screen={screen} />
            </motion.div>
          </AnimatePresence>
        </div>
      </Reveal>

      <div className="figma-more">
        {/* Ristorante */}
        <Reveal className="figma-card is-rist" reducedMotion={reducedMotion}>
          <div className="figma-card-visual rist-visual">
            <img className="rist-a" src={rist.images[0]} alt="Ristorante, página inicial com pratos em destaque" loading="lazy" />
            <img className="rist-b" src={rist.images[1]} alt="Ristorante, página de serviços e formulário de contato" loading="lazy" />
            <img className="rist-phone" src={rist.phone} alt="Ristorante, versão para celular" loading="lazy" />
          </div>
          <div className="figma-card-info">
            <p className="figma-kind">{rist.kind}</p>
            <h3 className="figma-name">
              {rist.name}
              <span className="dot">.</span>
            </h3>
            <p className="figma-text">{rist.text}</p>
            <a className="figma-link" href={rist.url} target="_blank" rel="noreferrer">
              Abrir no Figma <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </Reveal>

        {/* HABGA */}
        <Reveal className="figma-card is-habga" reducedMotion={reducedMotion} delay={0.08}>
          <div className="figma-card-visual habga-visual" tabIndex={0} aria-label="Prévia do design do HABGA; passe o mouse para rolar">
            <img src={habga.tall} alt="Design completo da apresentação do TCC HABGA no Figma" loading="lazy" />
            <span className="habga-hint glass">passe o mouse para rolar</span>
          </div>
          <div className="figma-card-info">
            <p className="figma-kind">{habga.kind}</p>
            <h3 className="figma-name">
              {habga.name}
              <span className="dot">.</span>
            </h3>
            <p className="figma-text">{habga.text}</p>
            <div className="figma-links">
              <a className="figma-link" href={habga.url} target="_blank" rel="noreferrer">
                Ver protótipo <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a className="figma-link" href={habga.live} target="_blank" rel="noreferrer">
                Site no ar <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
