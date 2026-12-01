import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'
import { X } from 'lucide-react'
import AutoVideo from './AutoVideo'
import { profile } from '../data/profile'
import { Headline, Kicker } from './ui'

/* Colagem flutuante em profundidade (referência details.so).
   x/y em % do palco, w = largura em %, d = profundidade (quanto maior, mais perto e mais rápido).
   kind: screen (tela 4:3), tall (foto 3:4), post (Instagram 4:5), video, doll (recorte), text, pill. */
const shots = [...profile.projects.filter((p) => p.image).map((p) => p.image), ...profile.clients.map((c) => c.image)]
const lab = (n) => `${import.meta.env.BASE_URL}lab/${n}`
const CARDS = [
  { kind: 'tall', src: profile.portrait, alt: 'Selfie da Gyovanna', x: 3, y: 5, w: 12, r: -6, d: 1.4 },
  { kind: 'screen', src: shots[0], alt: 'Tela do TCC', x: 20, y: 1, w: 17, r: 3, d: 0.7 },
  { kind: 'post', src: lab('news-01.jpg'), alt: 'Post do @blausteinlabs: a semana mais caótica da tecnologia', x: 43, y: 0, w: 11, r: -2, d: 1.1 },
  { kind: 'screen', src: shots[1], alt: 'Tela do Gah Jogos', x: 61, y: 4, w: 18, r: 5, d: 1.0 },
  { kind: 'tall', src: profile.cafe, alt: 'Boneca 3D da Gyovanna no café', x: 86, y: 8, w: 11, r: 6, d: 1.3, hideMobile: true },
  { kind: 'pill', text: '@blausteinlabs', x: 27, y: 25, r: -4, d: 1.7, tone: 'blue' },
  { kind: 'pill', text: 'mogi das cruzes, sp', x: 60, y: 27, r: 3, d: 1.6, tone: 'ink', hideMobile: true },
  { kind: 'text', text: 'TI desde 2025', x: 2, y: 38, w: 10, r: 8, d: 0.6, tone: 'berry' },
  { kind: 'tall', src: profile.cinema, alt: 'Boneca 3D da Gyovanna no cinema, atrás do Einstein, roubando a pipoca dele', x: 82, y: 36, w: 16, r: -4, d: 1.6 },
  { kind: 'pill', text: 'não é o Ein-stein ;)', x: 77, y: 58, r: 5, d: 1.9, tone: 'blue', hideMobile: true },
  { kind: 'doll', src: profile.thinking, alt: 'Boneca 3D da Gyovanna pensando', x: 9, y: 53, w: 13, r: 0, d: 1.5 },
  { kind: 'pill', text: 'sei back-end, mas amo o front', x: 66, y: 62, r: -3, d: 1.8, tone: 'petal', hideMobile: true },
  { kind: 'video', src: lab('motion-03.mp4'), poster: lab('motion-03.jpg'), alt: 'Vídeo do @blausteinlabs: prompts que viram motion graphics', x: 29, y: 66, w: 11, r: -5, d: 1.2 },
  { kind: 'screen', src: shots[2], alt: 'Tela do portfólio da Gaby', x: 3, y: 80, w: 17, r: 4, d: 1.25 },
  { kind: 'screen', src: shots[3], alt: 'Tela do site da Dra. Marianna', x: 60, y: 76, w: 18, r: -3, d: 0.9 },
  { kind: 'doll', src: profile.avatarWink, alt: 'Boneca 3D da Gyovanna piscando', x: 86, y: 74, w: 11, r: 4, d: 1.7, hideMobile: true },
]

function Card({ card, i, mx, my, progress, onOpen, reducedMotion }) {
  const tx = useTransform(mx, (v) => v * card.d * -40)
  const ty = useTransform(my, (v) => v * card.d * -30)
  const sy = useTransform(progress, [0, 1], reducedMotion ? [0, 0] : [card.d * 110, card.d * -110])
  const y = useTransform([ty, sy], ([a, b]) => a + b)
  const media = card.src && card.kind !== 'doll'
  const Tag = media ? motion.button : motion.div
  const cls = ['bs-card', `k-${card.kind}`, card.tone && `tone-${card.tone}`, card.hideMobile && 'hide-mobile'].filter(Boolean).join(' ')

  return (
    <Tag
      className={cls}
      style={{ '--x': card.x, '--y': card.y, '--w': card.w || 0, '--f': `${4 + (i % 5)}s`, '--fd': `${-i * 0.7}s`, x: tx, y, rotate: card.r, zIndex: Math.round(card.d * 10) }}
      initial={reducedMotion ? false : { opacity: 0, scale: 0.6 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-5% 0px' }}
      transition={{ type: 'spring', stiffness: 160, damping: 18, delay: (i % 8) * 0.05 }}
      whileHover={!reducedMotion ? { scale: 1.08, rotate: 0, zIndex: 40 } : undefined}
      onClick={media ? () => onOpen(card) : undefined}
      data-cursor={media ? 'ampliar' : undefined}
      aria-label={media ? `Ampliar: ${card.alt}` : undefined}
    >
      <span className="bs-float">
        {card.kind === 'video' ? (
          <AutoVideo src={card.src} poster={card.poster} preload="metadata" />
        ) : card.src ? (
          <img src={card.src} alt={card.kind === 'doll' ? card.alt : ''} loading="lazy" draggable="false" />
        ) : (
          <span>{card.text}</span>
        )}
      </span>
    </Tag>
  )
}

export default function Backstage({ reducedMotion }) {
  const ref = useRef(null)
  const [open, setOpen] = useState(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const smx = useSpring(mx, { stiffness: 50, damping: 18 })
  const smy = useSpring(my, { stiffness: 50, damping: 18 })
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })

  const onMove = (e) => {
    if (reducedMotion) return
    const r = ref.current.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <section className="backstage" id="bastidores" ref={ref} onPointerMove={onMove}>
      <div className="bs-stage">
        <div className="bs-cards">
          {CARDS.map((c, i) => (
            <Card key={i} card={c} i={i} mx={smx} my={smy} progress={scrollYProgress} onOpen={setOpen} reducedMotion={reducedMotion} />
          ))}
        </div>
        <div className="bs-center">
          <Kicker>bastidores</Kicker>
          <Headline text="além do código" reducedMotion={reducedMotion} />
          <p>Os projetos, as telas e quem está por trás delas. Clique numa imagem para ampliar.</p>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div className="lightbox" role="dialog" aria-modal="true" aria-label={open.alt} onClick={() => setOpen(null)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.figure onClick={(e) => e.stopPropagation()} initial={{ scale: 0.92, y: 24 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, opacity: 0 }} transition={{ type: 'spring', stiffness: 260, damping: 26 }}>
              {open.kind === 'video' ? <video src={open.src} poster={open.poster} autoPlay loop playsInline controls /> : <img src={open.src} alt={open.alt} />}
              <figcaption>
                <span>{open.alt}</span>
                <button onClick={() => setOpen(null)} aria-label="Fechar" autoFocus>
                  <X size={18} aria-hidden="true" />
                </button>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
