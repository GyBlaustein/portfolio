import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, Check, MousePointerClick } from 'lucide-react'
import { profile } from '../data/profile'
import { Headline, Kicker, Reveal, useNearScreen } from './ui'

/* Tela de dispositivo com o site real rodando dentro (iframe em escala).
   Enquanto o site não carrega, mostra o print como pôster. */
export function LiveScreen({ url, poster, width, title, live }) {
  const box = useRef(null)
  const [scale, setScale] = useState(0.5)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    if (!box.current) return
    const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / width))
    ro.observe(box.current)
    return () => ro.disconnect()
  }, [width])

  return (
    <div className="screen" ref={box}>
      <img className="screen-poster" src={poster} alt="" aria-hidden="true" style={{ opacity: loaded ? 0 : 1 }} />
      {live && (
        <iframe
          title={title}
          src={url}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
          style={{ width, height: `${100 / scale}%`, transform: `scale(${scale})`, opacity: loaded ? 1 : 0 }}
        />
      )}
    </div>
  )
}

/* Notebook + celular com o mesmo site ao vivo. Usado em Trabalhos e Clientes. */
export function Devices({ url, image, mobile, name, reducedMotion }) {
  const [ref] = useNearScreen('400px')
  const [live, setLive] = useState(false)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const phoneY = useTransform(scrollYProgress, [0, 1], reducedMotion ? [0, 0] : [80, -80])
  const laptopRot = useTransform(scrollYProgress, [0, 0.45], reducedMotion ? [0, 0] : [14, 0])
  return (
    <div className="client-devices" ref={ref}>
      <motion.div className="laptop" style={{ rotateX: laptopRot, transformPerspective: 1600 }}>
        <div className="laptop-screen">
          <LiveScreen url={url} poster={image} width={1280} title={`${name}, versão desktop, ao vivo`} live={live} />
        </div>
        <div className="laptop-base" aria-hidden="true" />
      </motion.div>
      <motion.div className="phone" style={{ y: phoneY }}>
        <span className="phone-notch" aria-hidden="true" />
        <LiveScreen url={url} poster={mobile} width={390} title={`${name}, versão celular, ao vivo`} live={live} />
      </motion.div>
      {!live && (
        <button className="client-live-tag glass" onClick={() => setLive(true)}>
          <MousePointerClick size={15} aria-hidden="true" /> ver o site ao vivo
        </button>
      )}
    </div>
  )
}

function ClientFeature({ c, index, reducedMotion }) {
  const flip = index % 2 === 1

  return (
    <article className={`client${flip ? ' is-flip' : ''}`} style={{ '--c-bg': c.tone.bg, '--c-ink': c.tone.ink, '--c-accent': c.tone.accent }}>
      <Devices url={c.url} image={c.image} mobile={c.mobile} name={`Site de ${c.client}`} reducedMotion={reducedMotion} />

      <div className="client-text">
        <Kicker>
          cliente · {c.kind} · {c.year}
        </Kicker>
        <p className="client-name">{c.client}</p>
        <p className="client-field">{c.field}</p>
        <Headline text={c.title} as="h3" reducedMotion={reducedMotion} />
        <Reveal as="p" className="client-desc" reducedMotion={reducedMotion}>
          {c.text}
        </Reveal>
        <Reveal as="ul" className="client-delivered" reducedMotion={reducedMotion} delay={0.08}>
          {c.delivered.map((d) => (
            <li key={d}>
              <Check size={16} aria-hidden="true" />
              {d}
            </li>
          ))}
        </Reveal>
        <Reveal reducedMotion={reducedMotion} delay={0.14} className="client-foot">
          <ul className="client-tags" aria-label="Tecnologias">
            {c.tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <a className="btn client-btn" href={c.url} target="_blank" rel="noreferrer">
            Abrir site <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </article>
  )
}

export default function Clients({ reducedMotion }) {
  return (
    <section className="clients" id="clientes">
      <div className="section clients-inner">
        <header className="clients-head">
          <div>
            <Kicker>estúdio · sites de clientes</Kicker>
            <Headline text="feito para clientes" reducedMotion={reducedMotion} />
          </div>
          <Reveal as="p" className="clients-intro" reducedMotion={reducedMotion}>
            Estes sites não são prints: clique em “ver o site ao vivo” e navegue neles aqui dentro.
          </Reveal>
        </header>
        <div className="client-list">
          {profile.clients.map((c, i) => (
            <ClientFeature key={c.id} c={c} index={i} reducedMotion={reducedMotion} />
          ))}
        </div>
      </div>
    </section>
  )
}
