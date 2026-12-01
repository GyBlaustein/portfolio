import { useEffect, useRef, useState } from 'react'
import { motion, useAnimationFrame, useMotionValue, useScroll, useSpring, useVelocity } from 'framer-motion'

/* Botões "magnéticos": seguem levemente o cursor. Marque com data-magnetic. */
export function Magnetic({ reducedMotion }) {
  useEffect(() => {
    if (reducedMotion || !window.matchMedia('(pointer: fine)').matches) return
    let current = null
    const move = (e) => {
      const el = e.target.closest?.('[data-magnetic]')
      if (current && current !== el) {
        current.style.transform = ''
        current = null
      }
      if (!el) return
      current = el
      const r = el.getBoundingClientRect()
      const dx = (e.clientX - (r.left + r.width / 2)) * 0.25
      const dy = (e.clientY - (r.top + r.height / 2)) * 0.35
      el.style.transform = `translate(${dx}px, ${dy}px)`
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [reducedMotion])
  return null
}

/* Cursor personalizado: ponto + anel que cresce sobre links. Só em telas com mouse. */
export function Cursor({ reducedMotion }) {
  const [enabled, setEnabled] = useState(false)
  const [hover, setHover] = useState(false)
  const [label, setLabel] = useState('')
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const rx = useSpring(x, { stiffness: 500, damping: 40 })
  const ry = useSpring(y, { stiffness: 500, damping: 40 })

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    if (!fine || reducedMotion) return
    setEnabled(true)
    document.documentElement.classList.add('has-cursor')
    const move = (e) => {
      x.set(e.clientX)
      y.set(e.clientY)
      const el = e.target.closest?.('a, button, [data-cursor]')
      setHover(!!el)
      setLabel(el?.dataset?.cursor || '')
    }
    const reset = () => {
      setHover(false)
      setLabel('')
    }
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('click', reset)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('click', reset)
      document.documentElement.classList.remove('has-cursor')
    }
  }, [x, y, reducedMotion])

  if (!enabled) return null
  return (
    <>
      <motion.div className="cursor-dot" style={{ x, y }} aria-hidden="true" />
      <motion.div className={`cursor-ring${hover ? ' is-hover' : ''}${label ? ' has-label' : ''}`} style={{ x: rx, y: ry }} aria-hidden="true">
        {label && <span>{label}</span>}
      </motion.div>
    </>
  )
}

/* Faixa rolante: anda sozinha e acelera (e inverte) conforme a velocidade da rolagem. */
export function Ticker({ items, reducedMotion }) {
  const row = [...items, ...items]
  const track = useRef(null)
  const x = useMotionValue(0)
  const { scrollY } = useScroll()
  const velocity = useVelocity(scrollY)
  const smooth = useSpring(velocity, { damping: 50, stiffness: 300 })
  const dir = useRef(1)

  useAnimationFrame((_, delta) => {
    if (reducedMotion || !track.current) return
    const v = smooth.get() / 1000
    if (v < -0.05) dir.current = -1
    else if (v > 0.05) dir.current = 1
    const speed = (40 + Math.min(Math.abs(v) * 220, 900)) * dir.current
    const half = track.current.scrollWidth / 2
    let next = x.get() - (speed * delta) / 1000
    if (next <= -half) next += half
    if (next > 0) next -= half
    x.set(next)
  })

  return (
    <div className="ticker" aria-hidden="true">
      <motion.div className="ticker-track" ref={track} style={{ x }}>
        {row.map((t, i) => (
          <span key={i}>
            {t}
            <i className="dot">.</i>
          </span>
        ))}
      </motion.div>
    </div>
  )
}
