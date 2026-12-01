import { useEffect, useRef } from 'react'
import { animate, motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'
import { profile } from '../data/profile'
import { Petals, useNearScreen } from './ui'
import { BlinkAvatar } from './Intro'

const ease = [0.16, 1, 0.3, 1]

/* Número que conta do zero quando a capa abre (anos ficam fixos). */
function CountUp({ value, start }) {
  const ref = useRef(null)
  const n = Number(value.replace(/\D/g, ''))
  const suffix = value.replace(/[0-9]/g, '')
  const isYear = n > 1900
  useEffect(() => {
    if (!start || isYear || !ref.current) return
    const c = animate(0, n, {
      duration: 1.6,
      delay: 1.3,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => ref.current && (ref.current.textContent = Math.round(v) + suffix),
    })
    return () => c.stop()
  }, [start, n, suffix, isYear])
  return <span ref={ref}>{start || isYear ? value : '0' + suffix}</span>
}

/* Código de barras de banca de revista. */
function Barcode() {
  const bars = '1011001110100101101100101011100110101001011011001'.split('')
  return (
    <div className="barcode" aria-hidden="true">
      <svg viewBox={`0 0 ${bars.length * 2} 40`} preserveAspectRatio="none">
        {bars.map((b, i) => (b === '1' ? <rect key={i} x={i * 2} y="0" width={i % 7 === 0 ? 1.6 : 1} height="40" /> : null))}
      </svg>
      <span>9 772026 000014</span>
    </div>
  )
}

export default function Cover({ reducedMotion, ready = true }) {
  const [ref] = useNearScreen('0px')
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })

  // Profundidade: o nome anda devagar, o avatar mais rápido, as pétalas mais ainda
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 60, damping: 20 })
  const sy = useSpring(my, { stiffness: 60, damping: 20 })
  const mastX = useTransform(sx, (v) => v * -10)
  const avX = useTransform(sx, (v) => v * 18)
  const avY = useTransform(sy, (v) => v * 8)
  const mastScrollY = useTransform(scrollYProgress, [0, 1], ['0%', '40%'])
  const avScrollY = useTransform(scrollYProgress, [0, 1], ['0%', '12%'])

  useEffect(() => {
    if (reducedMotion) return
    const on = (e) => {
      mx.set(e.clientX / window.innerWidth - 0.5)
      my.set(e.clientY / window.innerHeight - 0.5)
    }
    window.addEventListener('pointermove', on, { passive: true })
    return () => window.removeEventListener('pointermove', on)
  }, [mx, my, reducedMotion])

  const d = (s) => (reducedMotion ? 0 : s)
  const go = (v) => (ready ? v : undefined)
  const letters = profile.firstName.split('')

  return (
    <section className="cover" id="capa" ref={ref}>
      <div className="cover-sky">
        <img className="sky-img" src={`${import.meta.env.BASE_URL}img/ceu-dia.webp`} alt="" aria-hidden="true" fetchPriority="high" />
      </div>

      <motion.h1 className="masthead" style={{ x: mastX, y: mastScrollY }} aria-label={profile.fullName}>
        {letters.map((ch, i) => (
          <span className="mast-mask" key={i} aria-hidden="true">
            <motion.span
              className="mast-char"
              initial={reducedMotion ? false : { y: '100%' }}
              animate={go({ y: '0%' })}
              transition={{ duration: 1.2, delay: d(0.15 + i * 0.05), ease }}
            >
              {ch}
            </motion.span>
          </span>
        ))}
      </motion.h1>

      <motion.div className="cover-issue" initial={reducedMotion ? false : { opacity: 0 }} animate={go({ opacity: 1 })} transition={{ duration: 1, delay: d(0.9) }}>
        <span>
          portfólio · {profile.issue} · {profile.year}
        </span>
        <span>{profile.disciplines.join(' · ')}</span>
      </motion.div>

      <motion.div className="cover-avatar-wrap" style={{ x: avX, y: avY }}>
        <motion.div
          className="avatar-box"
          style={{ y: avScrollY }}
          initial={reducedMotion ? false : { opacity: 0, y: 80, scale: 0.96 }}
          animate={go({ opacity: 1, y: 0, scale: 1 })}
          transition={{ duration: 1.5, delay: d(0.35), ease }}
        >
          <BlinkAvatar className="cover-avatar" eager alt="Avatar 3D da Gyovanna, de cabelo castanho longo e blusa preta de gola alta" />
        </motion.div>
      </motion.div>

      {['left', 'right'].map((side, s) => (
        <motion.aside
          key={side}
          className={`coverlines coverlines-${side}`}
          initial={reducedMotion ? false : { opacity: 0, x: side === 'left' ? -24 : 24 }}
          animate={go({ opacity: 1, x: 0 })}
          transition={{ duration: 1, delay: d(1.2 + s * 0.15), ease }}
        >
          {profile.coverLines[side].map((c) => (
            <div className="coverline" key={c.kicker}>
              <p className="kicker">{c.kicker}</p>
              <p className="coverline-text">{c.text}</p>
            </div>
          ))}
        </motion.aside>
      ))}

      <motion.dl
        className="cover-stats glass-dark"
        initial={reducedMotion ? false : { opacity: 0, y: 30 }}
        animate={go({ opacity: 1, y: 0 })}
        transition={{ duration: 1, delay: d(1.3), ease }}
      >
        {profile.stats.map((s) => (
          <div key={s.label}>
            <dt>{s.label}</dt>
            <dd>
              <CountUp value={s.value} start={ready && !reducedMotion ? true : reducedMotion} />
            </dd>
          </div>
        ))}
      </motion.dl>

      <Barcode />
      <Petals />
    </section>
  )
}
