import { useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { profile } from '../data/profile'
import { Headline, Kicker, Reveal } from './ui'

const ENTRIES = [
  { id: 'carta', title: 'carta da editora', note: 'quem é a gyovanna', image: profile.cafe },
  { id: 'trabalhos', title: 'trabalhos selecionados', note: 'TCC e jogos web', image: profile.projects[0].image },
  { id: 'clientes', title: 'feito para clientes', note: 'Gaby e Dra. Marianna, ao vivo', image: profile.clients[1].image },
  { id: 'figma', title: 'design no figma', note: 'baixa e alta fidelidade', image: profile.figma.glow.screens[0].alta },
  { id: 'lab', title: 'o laboratório', note: '@blausteinlabs', image: profile.lab.posts[0].slides[0].src },
  { id: 'ferramentas', title: 'skills + tools', note: 'o que tem na bancada', image: null },
  { id: 'formacao', title: 'trajetória', note: 'TI desde 2025', image: null },
  { id: 'certificados', title: 'certificações', note: `${profile.certificates.length} certificados`, image: null },
  { id: 'bastidores', title: 'além do código', note: 'bastidores da edição', image: profile.projects[1].image },
  { id: 'contato', title: 'vamos conversar', note: 'contato', image: profile.avatar },
]

/* Sumário: passar o mouse numa linha mostra uma prévia que segue o cursor. */
export default function Contents({ reducedMotion }) {
  const box = useRef(null)
  const [hover, setHover] = useState(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 300, damping: 30 })
  const sy = useSpring(y, { stiffness: 300, damping: 30 })

  const onMove = (e) => {
    const r = box.current.getBoundingClientRect()
    x.set(e.clientX - r.left)
    y.set(e.clientY - r.top)
  }
  const preview = hover !== null ? ENTRIES[hover] : null

  return (
    <section className="contents section" id="sumario">
      <div className="contents-head">
        <Kicker>sumário · {profile.issue}</Kicker>
        <Headline text="nesta edição" reducedMotion={reducedMotion} />
      </div>

      <ol className="contents-list" ref={box} onPointerMove={onMove} onPointerLeave={() => setHover(null)}>
        {ENTRIES.map((e, i) => (
          <Reveal as="li" key={e.id} reducedMotion={reducedMotion} delay={i * 0.05}>
            <a href={`#${e.id}`} onPointerEnter={() => setHover(i)} onFocus={() => setHover(i)} onBlur={() => setHover(null)}>
              <span className="contents-num">{String(i + 1).padStart(2, '0')}</span>
              <span className="contents-title">{e.title}</span>
              <span className="contents-note">{e.note}</span>
              <ArrowUpRight className="contents-arrow" size={22} aria-hidden="true" />
            </a>
          </Reveal>
        ))}

        <AnimatePresence>
          {preview && preview.image && !reducedMotion && (
            <motion.span
              key={preview.id}
              className="contents-preview"
              style={{ x: sx, y: sy }}
              initial={{ opacity: 0, scale: 0.85, rotate: -6 }}
              animate={{ opacity: 1, scale: 1, rotate: -3 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.25 }}
              aria-hidden="true"
            >
              <img src={preview.image} alt="" />
            </motion.span>
          )}
        </AnimatePresence>
      </ol>
    </section>
  )
}
