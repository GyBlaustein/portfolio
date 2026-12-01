import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { profile } from '../data/profile'
import { useActiveSection } from './ui'

export const SECTIONS = [
  { id: 'carta', label: 'Sobre' },
  { id: 'trabalhos', label: 'Trabalhos' },
  { id: 'clientes', label: 'Clientes' },
  { id: 'lab', label: 'Lab' },
  { id: 'ferramentas', label: 'Ferramentas' },
  { id: 'formacao', label: 'Trajetória' },
]
const IDS = ['capa', 'sumario', ...SECTIONS.map((s) => s.id), 'figma', 'certificados', 'bastidores', 'contato']

export function Progress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30 })
  return <motion.div className="progress" style={{ scaleX }} aria-hidden="true" />
}

/* Seções de fundo escuro: o menu fica escuro por cima delas para continuar legível. */
const DARK = ['trabalhos', 'lab']
function useOnDark() {
  const [dark, setDark] = useState(false)
  useEffect(() => {
    let raf = 0
    const check = () => {
      raf = 0
      const y = 40
      setDark(
        DARK.some((id) => {
          const r = document.getElementById(id)?.getBoundingClientRect()
          return r && r.top <= y && r.bottom >= y
        }),
      )
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check)
    }
    check()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])
  return dark
}

export default function Nav() {
  const [open, setOpen] = useState(false)
  const seen = useActiveSection(IDS)
  const active = seen === 'certificados' ? 'formacao' : seen === 'figma' ? 'trabalhos' : seen
  const onDark = useOnDark()

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className={`nav${open ? ' is-open' : ''}${onDark ? ' on-dark' : ''}`}>
      <a className="nav-logo glass" href="#capa" aria-label="Início">
        <span className="nav-logo-mark">
          gy<span className="dot">.</span>
        </span>
        <span className="nav-logo-issue">{profile.issue}</span>
      </a>

      <nav className="nav-pill glass" aria-label="Seções">
        <ul id="nav-links">
          {SECTIONS.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} onClick={() => setOpen(false)} aria-current={active === s.id ? 'true' : undefined}>
                {active === s.id && <motion.span layoutId="nav-active" className="nav-active" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                <span>{s.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <a className="nav-cta" href="#contato" data-magnetic data-label="contato">
        Fale comigo
      </a>
      <button className="nav-menu glass" aria-expanded={open} aria-controls="nav-links" onClick={() => setOpen((v) => !v)}>
        {open ? 'Fechar' : 'Menu'}
      </button>
    </header>
  )
}
