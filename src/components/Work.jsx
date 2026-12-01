import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { profile } from '../data/profile'
import { Headline, Kicker, Reveal, useTilt } from './ui'
import { Devices } from './Clients'

/* Capa do laboratório 3D (projeto sem site próprio): anéis em CSS 3D. */
function LabArt() {
  return (
    <div className="lab-art" aria-hidden="true">
      <div className="lab-rings">
        {[0, 1, 2].map((i) => (
          <span key={i} style={{ '--i': i }} />
        ))}
        <i />
      </div>
      <p className="lab-art-title">
        3d lab<span className="dot">.</span>
      </p>
      <p className="lab-art-handle">@gy_blaustein</p>
    </div>
  )
}

function Spread({ project, index, reducedMotion }) {
  const ref = useRef(null)
  const tilt = useTilt(6)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] })
  const rotateX = useTransform(scrollYProgress, [0, 1], reducedMotion ? [0, 0] : [18, 0])
  const scale = useTransform(scrollYProgress, [0, 1], reducedMotion ? [1, 1] : [0.9, 1])
  const flip = index % 2 === 1
  const featured = index === 0

  return (
    <article className={`spread${flip ? ' is-flip' : ''}${featured ? ' is-featured' : ''}`} ref={ref}>
      {project.mobile ? (
        <div className="spread-visual is-devices">
          <Devices url={project.url} image={project.image} mobile={project.mobile} name={project.name} reducedMotion={reducedMotion} />
        </div>
      ) : (
      <motion.div className="spread-visual" style={{ rotateX, scale, transformPerspective: 1400 }}>
        <motion.a
          href={project.url}
          target="_blank"
          rel="noreferrer"
          className="spread-frame"
          {...(reducedMotion ? {} : tilt)}
          aria-label={`Abrir ${project.name} em nova aba`}
          data-cursor="abrir"
        >
          {project.image ? <img src={project.image} alt={`Página inicial do projeto ${project.name}`} loading="lazy" /> : <LabArt />}
          <span className="spread-shine" aria-hidden="true" />
          <span className="spread-live glass">
            {project.image ? 'ver ao vivo' : 'ver no Instagram'} <ArrowUpRight size={16} aria-hidden="true" />
          </span>
        </motion.a>
      </motion.div>
      )}

      <div className="spread-text">
        <Reveal reducedMotion={reducedMotion}>
          <Kicker>
            n° {String(index + 1).padStart(2, '0')} · {project.kicker} · {project.year}
          </Kicker>
        </Reveal>
        <Headline text={project.name} as="h3" reducedMotion={reducedMotion} />
        <Reveal as="p" className="spread-desc" reducedMotion={reducedMotion} delay={0.1}>
          {project.text}
        </Reveal>
        <Reveal reducedMotion={reducedMotion} delay={0.18} className="spread-foot">
          <ul className="chips" aria-label="Tecnologias">
            {project.tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <a className="btn btn-light" href={project.url} target="_blank" rel="noreferrer">
            {project.image ? 'Abrir site' : 'Ver no Instagram'} <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </article>
  )
}

export default function Work({ reducedMotion }) {
  return (
    <section className="work" id="trabalhos">
      <div className="section">
        <header className="work-head">
          <div>
            <Kicker>matérias · {String(profile.projects.length).padStart(2, '0')}</Kicker>
            <Headline text="trabalhos selecionados" reducedMotion={reducedMotion} />
          </div>
          <Reveal as="p" className="work-intro" reducedMotion={reducedMotion}>
            Os sites rodam de verdade aqui dentro: clique em “ver o site ao vivo” para jogar e navegar.
          </Reveal>
        </header>
        <div className="spreads">
          {profile.projects.map((p, i) => (
            <Spread key={p.id} project={p} index={i} reducedMotion={reducedMotion} />
          ))}
        </div>
      </div>
    </section>
  )
}
