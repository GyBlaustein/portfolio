import { Component, useEffect, useRef, useState } from 'react'
import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion'

const ease = [0.16, 1, 0.3, 1]

/* Título no estilo da revista: minúsculas, apertado, com o ponto final colorido.
   As palavras sobem de dentro de uma máscara quando o título entra na tela. */
export function Headline({ text, as: Tag = 'h2', className = '', reducedMotion, dot = true }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-12% 0px' })
  const words = text.split(' ')
  return (
    <Tag ref={ref} className={`headline ${className}`} aria-label={text}>
      {words.map((w, i) => (
        <span className="hl-mask" key={i} aria-hidden="true">
          <motion.span
            className="hl-word"
            initial={reducedMotion ? false : { y: '105%' }}
            animate={inView || reducedMotion ? { y: '0%' } : undefined}
            transition={{ duration: 0.9, delay: i * 0.06, ease }}
          >
            {w}
            {dot && i === words.length - 1 && <span className="dot">.</span>}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}

/* Rótulo espaçado em mono, como "BRAND · WEB · SOCIAL" da referência. */
export function Kicker({ children, className = '' }) {
  return <p className={`kicker ${className}`}>{children}</p>
}

export function Reveal({ children, className = '', reducedMotion, delay = 0, as = 'div', y = 28, ...rest }) {
  const M = motion[as]
  if (reducedMotion) return <M className={className} {...rest}>{children}</M>
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: 0.9, delay, ease }}
      {...rest}
    >
      {children}
    </M>
  )
}

/* Inclinação 3D seguindo o ponteiro. */
export function useTilt(max = 8) {
  const x = useMotionValue(0.5)
  const y = useMotionValue(0.5)
  const rotateX = useSpring(useTransform(y, [0, 1], [max, -max]), { stiffness: 150, damping: 18 })
  const rotateY = useSpring(useTransform(x, [0, 1], [-max, max]), { stiffness: 150, damping: 18 })
  const gx = useTransform(x, (v) => `${v * 100}%`)
  const gy = useTransform(y, (v) => `${v * 100}%`)
  return {
    style: { rotateX, rotateY, '--gx': gx, '--gy': gy, transformPerspective: 1200 },
    onPointerMove: (e) => {
      const r = e.currentTarget.getBoundingClientRect()
      x.set((e.clientX - r.left) / r.width)
      y.set((e.clientY - r.top) / r.height)
    },
    onPointerLeave: () => {
      x.set(0.5)
      y.set(0.5)
    },
  }
}

/* Diz se um elemento está perto da tela (para pausar/montar WebGL). */
export function useNearScreen(margin = '200px') {
  const ref = useRef(null)
  const [near, setNear] = useState(false)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        setNear(e.isIntersecting)
        if (e.isIntersecting) setSeen(true)
      },
      { rootMargin: margin },
    )
    if (ref.current) io.observe(ref.current)
    return () => io.disconnect()
  }, [margin])
  return [ref, near, seen]
}

export function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [ids])
  return active
}

export class WebGLBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? (this.props.fallback ?? null) : this.props.children
  }
}

/* Pétalas rosa desfocadas em primeiro plano (como na foto da cadeira no morro). */
export function Petals({ count = 7, className = '' }) {
  return (
    <div className={`petals ${className}`} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <span key={i} style={{ '--i': i }} />
      ))}
    </div>
  )
}
