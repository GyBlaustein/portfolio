import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, Mail, MessageCircle } from 'lucide-react'
import { profile } from '../data/profile'
import { Headline, Kicker, Petals, Reveal } from './ui'
import { BlinkAvatar } from './Intro'


export default function Finale({ reducedMotion }) {
  const stage = useRef(null)
  const { scrollYProgress } = useScroll({ target: stage, offset: ['start end', 'end end'] })
  const rightY = useTransform(scrollYProgress, [0.25, 1], reducedMotion ? ['0%', '0%'] : ['80%', '0%'])
  return (
    <footer className="finale" id="contato">
      <div className="finale-sky">
        <img className="sky-img" src={`${import.meta.env.BASE_URL}img/ceu-tarde.webp`} alt="" aria-hidden="true" loading="lazy" />
      </div>

      <div className="finale-inner">
        <Kicker>última página · contato</Kicker>
        <Headline text="vamos conversar" as="h2" className="finale-title" reducedMotion={reducedMotion} />
        <Reveal as="p" className="finale-lead" reducedMotion={reducedMotion}>
          Aberta a oportunidades em front-end, UI/UX e experiências interativas. Me manda um e-mail ou uma mensagem.
        </Reveal>
        <Reveal className="finale-direct" reducedMotion={reducedMotion} delay={0.05}>
          <a className="finale-main" href={`mailto:${profile.contact.email}`} data-magnetic>
            <Mail size={20} aria-hidden="true" />
            <span>
              <small>e-mail</small>
              {profile.contact.email}
            </span>
          </a>
          <a className="finale-main is-whats" href={profile.contact.whatsapp.href} target="_blank" rel="noreferrer" data-magnetic>
            <MessageCircle size={20} aria-hidden="true" />
            <span>
              <small>WhatsApp</small>
              {profile.contact.whatsapp.label}
            </span>
          </a>
        </Reveal>
        <Reveal as="ul" className="finale-links" reducedMotion={reducedMotion} delay={0.1}>
          {profile.contact.links.map((l) => (
            <li key={l.label}>
              <a className="glass" href={l.href} target="_blank" rel="noreferrer" data-magnetic>
                {l.label} <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </li>
          ))}
        </Reveal>
      </div>

      <div className="finale-dolls" ref={stage} aria-hidden="true">
        <motion.div className="finale-wink" style={{ y: rightY }}>
          <motion.span
            className="finale-bubble"
            initial={reducedMotion ? false : { opacity: 0, scale: 0.4, rotate: -8 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: false, amount: 0.6 }}
            transition={{ type: 'spring', stiffness: 260, damping: 14, delay: 0.5 }}
          >
            te espero lá<span className="dot">!</span>
          </motion.span>
          <BlinkAvatar every={2600} />
        </motion.div>
      </div>

      <div className="colophon">
        <span>
          gy<span className="dot">.</span> {profile.issue} · {profile.year}
        </span>
        <span>{profile.fullName} · feito em React</span>
        <a href="#capa">voltar à capa ↑</a>
      </div>
      <Petals className="petals-finale" />
    </footer>
  )
}
