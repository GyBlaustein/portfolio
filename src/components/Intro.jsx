import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { profile } from '../data/profile'

const ease = [0.76, 0, 0.24, 1]

/* Boneca que pisca: duas imagens alinhadas, a "piscada" aparece por um instante.
   Pisca sozinha de tempos em tempos e também quando o mouse passa por cima. */
export function BlinkAvatar({ className = '', every = 4200, alt = '', eager = false }) {
  const [wink, setWink] = useState(false)
  const timer = useRef()

  useEffect(() => {
    let alive = true
    const loop = () => {
      timer.current = setTimeout(() => {
        if (!alive) return
        setWink(true)
        setTimeout(() => alive && setWink(false), 520)
        loop()
      }, every + Math.random() * 1800)
    }
    loop()
    return () => {
      alive = false
      clearTimeout(timer.current)
    }
  }, [every])

  return (
    <span className={`blink ${className}`} onPointerEnter={() => setWink(true)} onPointerLeave={() => setWink(false)}>
      <img src={profile.avatar} alt={alt} draggable="false" fetchPriority={eager ? 'high' : undefined} />
      <img className="blink-wink" src={profile.avatarWink} alt="" aria-hidden="true" draggable="false" style={{ opacity: wink ? 1 : 0 }} />
    </span>
  )
}

/* Pré-carrega as imagens da capa antes de abrir a revista. */
function preload(srcs) {
  return Promise.all(
    srcs.map(
      (src) =>
        new Promise((res) => {
          const im = new Image()
          im.onload = im.onerror = res
          im.src = src
        }),
    ),
  )
}

/* Abertura: a boneca aparece, pisca, o contador chega a 100 e a capa se abre em duas cortinas. */
export function Intro({ onDone, reducedMotion }) {
  const [count, setCount] = useState(0)
  const [show, setShow] = useState(!reducedMotion)
  const [wink, setWink] = useState(false)

  useEffect(() => {
    if (reducedMotion) {
      onDone()
      return
    }
    let raf
    let loaded = false
    preload([profile.avatar, profile.avatarWink, profile.portrait]).then(() => (loaded = true))
    const start = performance.now()
    const min = 1300
    const tick = (now) => {
      const t = Math.min(1, (now - start) / min)
      const target = loaded ? t : Math.min(t, 0.9)
      setCount(Math.round((1 - Math.pow(1 - target, 3)) * 100))
      if (target < 1) raf = requestAnimationFrame(tick)
      else
        setTimeout(() => {
          setShow(false)
          onDone()
        }, 250)
    }
    raf = requestAnimationFrame(tick)
    const w1 = setTimeout(() => setWink(true), 650)
    const w2 = setTimeout(() => setWink(false), 1100)
    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(w1)
      clearTimeout(w2)
    }
  }, [onDone, reducedMotion])

  return (
    <AnimatePresence>
      {show && (
        <motion.div className="intro" aria-hidden="true" exit={{ opacity: 1 }} transition={{ duration: 0.9 }}>
          <motion.div className="intro-panel front" exit={{ y: '-100%', borderBottomLeftRadius: '50% 12%', borderBottomRightRadius: '50% 12%' }} transition={{ duration: 0.85, ease }}>
            <motion.div
              className="intro-doll"
              initial={{ y: 40, opacity: 0, scale: 0.92 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            >
              <img src={profile.avatar} alt="" />
              <img className="blink-wink" src={profile.avatarWink} alt="" style={{ opacity: wink ? 1 : 0 }} />
            </motion.div>
            <div className="intro-meta">
              <span>gy.</span>
              <span>{profile.issue}</span>
              <span className="intro-count">{String(count).padStart(3, '0')}</span>
            </div>
            <span className="intro-bar" style={{ transform: `scaleX(${count / 100})` }} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/* Transição entre seções: uma "página" cobre a tela, o site pula para a seção e a página sai.
   Disparada pelo SmoothScroll ao clicar em links internos. */
export function PageTransition() {
  const [label, setLabel] = useState(null)

  useEffect(() => {
    const on = (e) => setLabel(e.detail.label)
    window.addEventListener('gy:transition', on)
    return () => window.removeEventListener('gy:transition', on)
  }, [])

  useEffect(() => {
    if (label === null) return
    const t = setTimeout(() => setLabel(null), 620)
    return () => clearTimeout(t)
  }, [label])

  return (
    <AnimatePresence>
      {label !== null && (
        <motion.div
          className="page-wipe"
          initial={{ clipPath: 'inset(100% 0 0 0)' }}
          animate={{ clipPath: 'inset(0% 0 0 0)' }}
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.5, ease }}
          aria-hidden="true"
        >
          <motion.span initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -30, opacity: 0 }} transition={{ duration: 0.4, delay: 0.1 }}>
            {label}
            <i className="dot">.</i>
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
