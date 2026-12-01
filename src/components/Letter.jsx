import { motion } from 'framer-motion'
import { profile } from '../data/profile'
import { Headline, Kicker, Reveal } from './ui'

export default function Letter({ reducedMotion }) {
  const { hello, paragraphs, quote, meta } = profile.letter
  const ease = [0.16, 1, 0.3, 1]
  const view = { once: true, margin: '-12% 0px' }

  return (
    <section className="letter section" id="carta">
      <div className="letter-figure">
        <motion.div
          className="letter-photo"
          initial={reducedMotion ? false : { opacity: 0, y: 40, rotate: 2 }}
          whileInView={{ opacity: 1, y: 0, rotate: 0 }}
          viewport={view}
          transition={{ duration: 0.9, ease }}
        >
          <img src={profile.portrait} alt="Gyovanna, de cabelo castanho longo e blusa preta, numa selfie dentro do carro" loading="lazy" />
          <span className="letter-photo-tag glass">eu, de verdade</span>
        </motion.div>
        <motion.img
          className="letter-doll"
          src={profile.doll}
          alt="Boneca 3D da Gyovanna, sentada e apoiada na foto"
          initial={reducedMotion ? false : { opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={view}
          transition={{ duration: 1, delay: 0.25, ease }}
          width="595"
          height="1076"
        />
      </div>

      <div className="letter-body">
        <Kicker>carta da editora</Kicker>
        <Headline text={hello.replace(/\.$/, '')} reducedMotion={reducedMotion} />
        <div className="letter-columns">
          {paragraphs.map((p, i) => (
            <Reveal as="p" key={i} reducedMotion={reducedMotion} delay={i * 0.08} className="">
              {p}
            </Reveal>
          ))}
        </div>
        <Reveal as="blockquote" className="pullquote" reducedMotion={reducedMotion}>
          “{quote}”
        </Reveal>
        <dl className="letter-meta">
          {meta.map((m) => (
            <div key={m.label}>
              <dt>{m.label}</dt>
              <dd>{m.value}</dd>
            </div>
          ))}
        </dl>
        <p className="signature">Gyovanna Blaustein</p>
      </div>
    </section>
  )
}
