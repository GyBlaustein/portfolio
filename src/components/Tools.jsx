import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { profile } from '../data/profile'
import { Headline, Kicker, Reveal, useTilt } from './ui'

export default function Tools({ reducedMotion }) {
  const tools = profile.tools
  const [selected, setSelected] = useState(tools[0].id)
  const tool = tools.find((t) => t.id === selected)
  const tilt = useTilt(7)

  return (
    <section className="tools" id="ferramentas">
      <div className="section tools-inner">
        <div className="tools-card">
          <div className="tools-top">
            <header className="tools-head">
              <Kicker>bancada · {String(tools.length).padStart(2, '0')} ferramentas</Kicker>
              <Headline text="skills + tools" reducedMotion={reducedMotion} />
              <p className="tools-lead">Toque ou passe o mouse num ícone para ver como eu uso cada ferramenta.</p>
            </header>
            <motion.figure className="tools-photo" {...(reducedMotion ? {} : tilt)}>
              <img src={profile.apps} alt="Boneca 3D da Gyovanna encostada num poste, à noite, cercada de cartões flutuantes com React, Figma, Canva e CapCut" loading="lazy" />
              <span className="tools-photo-tag glass">a stack, versão rua</span>
            </motion.figure>
          </div>

          <div className="tools-grid" role="group" aria-label="Ferramentas">
            {tools.map((t, i) => (
              <Reveal key={t.id} reducedMotion={reducedMotion} delay={i * 0.04} y={20}>
                <button
                  className={`tool${t.id === selected ? ' is-on' : ''}`}
                  onClick={() => setSelected(t.id)}
                  onPointerEnter={() => setSelected(t.id)}
                  aria-pressed={t.id === selected}
                >
                  <span className="tool-icon">
                    <img src={t.logo} alt="" loading="lazy" draggable="false" />
                  </span>
                  <span className="tool-name">{t.name}</span>
                </button>
              </Reveal>
            ))}
          </div>

          <div className="tool-detail" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.div
                key={tool.id}
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="tool-detail-inner"
              >
                <p className="tool-detail-name">
                  {tool.name}
                  <span className="dot">.</span>
                </p>
                <p>
                  <span className="kicker">o que é</span>
                  {tool.what}
                </p>
                <p>
                  <span className="kicker">como eu uso</span>
                  {tool.how}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
