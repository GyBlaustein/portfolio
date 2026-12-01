import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { profile } from '../data/profile'
import { Headline, Kicker, Reveal } from './ui'

/* Trajetória: uma linha do tempo que se desenha conforme a rolagem.
   Só fatos confirmados; o currículo completo fica no LinkedIn. */
export default function Education({ reducedMotion }) {
  const list = useRef(null)
  const { scrollYProgress } = useScroll({ target: list, offset: ['start 75%', 'end 60%'] })
  const draw = useSpring(scrollYProgress, { stiffness: 90, damping: 24 })
  const linkedin = profile.contact.links.find((l) => l.label === 'LinkedIn')

  return (
    <section className="education section" id="formacao">
      <header className="edu-head">
        <Kicker>currículo</Kicker>
        <Headline text="trajetória" reducedMotion={reducedMotion} />
        <Reveal as="p" className="edu-intro" reducedMotion={reducedMotion}>
          Comecei a estudar TI em 2025 e em 2026 entrei na área. O currículo completo está no LinkedIn.
        </Reveal>
        <Reveal reducedMotion={reducedMotion} delay={0.1}>
          <a className="btn edu-btn" href={linkedin.href} target="_blank" rel="noreferrer" data-magnetic>
            Ver no LinkedIn <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </Reveal>
      </header>

      <ol className="timeline" ref={list}>
        <span className="timeline-track" aria-hidden="true" />
        <motion.span className="timeline-fill" style={{ scaleY: reducedMotion ? 1 : draw }} aria-hidden="true" />
        {profile.education.map((e, i) => (
          <motion.li
            key={e.title}
            className="tl-item"
            initial={reducedMotion ? false : { opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-15% 0px' }}
            transition={{ duration: 0.8, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.span
              className="tl-dot"
              initial={reducedMotion ? false : { scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true, margin: '-15% 0px' }}
              transition={{ type: 'spring', stiffness: 400, damping: 14, delay: 0.15 }}
              aria-hidden="true"
            />
            <span className="tl-period">{e.period}</span>
            <h3 className="tl-title">{e.title}</h3>
            <p className="tl-place">{e.place}</p>
            <p className="tl-text">{e.text}</p>
            <span className="tl-num" aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </span>
          </motion.li>
        ))}
      </ol>
    </section>
  )
}
