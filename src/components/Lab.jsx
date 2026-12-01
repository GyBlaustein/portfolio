import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Copy, Play, Plus, Volume2, VolumeX, X } from 'lucide-react'
import { profile } from '../data/profile'
import { Kicker, Reveal } from './ui'
import AutoVideo from './AutoVideo'

const thumb = (s) => (s.type === 'video' ? s.poster : s.src)

/* Post em pilha: a capa na frente e os próximos slides aparecendo atrás. */
function PostStack({ post, index, onOpen, reducedMotion }) {
  const hasVideo = post.slides.some((s) => s.type === 'video')
  return (
    <Reveal reducedMotion={reducedMotion} delay={index * 0.08} className="lab-post-wrap">
      <button className="lab-post" onClick={() => onOpen(post.id, 0)} data-cursor="abrir" aria-label={`Abrir o carrossel: ${post.title}`}>
        {[2, 1].map((k) =>
          post.slides[k] ? (
            <span key={k} className={`lab-post-back back-${k}`} aria-hidden="true">
              <img src={thumb(post.slides[k])} alt="" loading="lazy" />
            </span>
          ) : null,
        )}
        <span className="lab-post-front">
          <img src={thumb(post.slides[0])} alt="" loading="lazy" />
          <span className="lab-post-badges">
            {hasVideo && (
              <span className="lab-badge">
                <Play size={12} aria-hidden="true" /> vídeo
              </span>
            )}
            <span className="lab-badge">
              <Copy size={12} aria-hidden="true" /> {post.slides.length}
            </span>
          </span>
        </span>
      </button>
      <p className="lab-post-kind">{post.kind}</p>
      <p className="lab-post-title">{post.title}</p>
    </Reveal>
  )
}

/* Visualizador de carrossel: setas, arrastar, teclado e vídeo com som opcional. */
function Viewer({ post, start, onClose }) {
  const [i, setI] = useState(start)
  const [dir, setDir] = useState(1)
  const [muted, setMuted] = useState(true)
  const closeRef = useRef(null)
  const n = post.slides.length
  const go = useCallback(
    (d) => {
      setDir(d)
      setI((v) => Math.min(n - 1, Math.max(0, v + d)))
    },
    [n],
  )
  const slide = post.slides[i]

  useEffect(() => {
    closeRef.current?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [go, onClose])

  return (
    <motion.div className="viewer" role="dialog" aria-modal="true" aria-label={post.title} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <div className={`viewer-inner${post.story ? ' is-story' : ''}`} onClick={(e) => e.stopPropagation()}>
        <div className="viewer-stage">
          <div className="viewer-bars" aria-hidden="true">
            {post.slides.map((_, k) => (
              <span key={k} className={k <= i ? 'is-on' : ''} />
            ))}
          </div>
          <AnimatePresence initial={false} custom={dir} mode="popLayout">
            <motion.div
              key={i}
              className="viewer-slide"
              custom={dir}
              initial={{ x: `${dir * 100}%`, opacity: 0.4 }}
              animate={{ x: '0%', opacity: 1 }}
              exit={{ x: `${dir * -100}%`, opacity: 0.4 }}
              transition={{ type: 'spring', stiffness: 300, damping: 34 }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.3}
              onDragEnd={(_, info) => {
                if (info.offset.x < -60) go(1)
                if (info.offset.x > 60) go(-1)
              }}
            >
              {slide.type === 'video' ? (
                <AutoVideo src={slide.src} poster={slide.poster} muted={muted} />
              ) : (
                <img src={slide.src} alt={`${post.title}, slide ${i + 1} de ${n}`} draggable="false" />
              )}
            </motion.div>
          </AnimatePresence>
          {slide.type === 'video' && (
            <button className="viewer-sound" onClick={() => setMuted((m) => !m)} aria-label={muted ? 'Ativar som' : 'Desativar som'}>
              {muted ? <VolumeX size={18} aria-hidden="true" /> : <Volume2 size={18} aria-hidden="true" />}
              {muted ? 'ativar som' : 'som ligado'}
            </button>
          )}
          <button className="viewer-nav prev" onClick={() => go(-1)} disabled={i === 0} aria-label="Slide anterior">
            <ChevronLeft size={22} aria-hidden="true" />
          </button>
          <button className="viewer-nav next" onClick={() => go(1)} disabled={i === n - 1} aria-label="Próximo slide">
            <ChevronRight size={22} aria-hidden="true" />
          </button>
        </div>

        <aside className="viewer-side">
          <div className="viewer-head">
            <img src={profile.lab.avatar} alt="" />
            <span>@{profile.lab.handle}</span>
            <button ref={closeRef} onClick={onClose} aria-label="Fechar">
              <X size={18} aria-hidden="true" />
            </button>
          </div>
          <p className="viewer-kind">{post.kind}</p>
          <p className="viewer-title">{post.title}</p>
          <p className="viewer-count">
            {String(i + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
          </p>
          <ul className="viewer-thumbs">
            {post.slides.map((s, k) => (
              <li key={k}>
                <button
                  className={k === i ? 'is-on' : ''}
                  onClick={() => {
                    setDir(k > i ? 1 : -1)
                    setI(k)
                  }}
                  aria-label={`Ir para o slide ${k + 1}`}
                >
                  <img src={thumb(s)} alt="" />
                </button>
              </li>
            ))}
          </ul>
          <a className="viewer-ig" href={profile.lab.url} target="_blank" rel="noreferrer">
            Ver no Instagram
          </a>
        </aside>
      </div>
    </motion.div>
  )
}

export default function Lab({ reducedMotion }) {
  const { handle, url, logo, bio, posts, stories } = profile.lab
  const all = [...stories, ...posts]
  const [open, setOpen] = useState(null)
  const post = open && all.find((p) => p.id === open.id)

  return (
    <section className="lab" id="lab">
      <div className="section lab-inner">
        <header className="lab-head">
          <div className="lab-brand">
            <Kicker>laboratório · instagram</Kicker>
            <img className="lab-logo" src={logo} alt="Blaustein Labs" />
            <p className="lab-bio">{bio}</p>
          </div>
          <div className="lab-follow">
            <p>
              Meu outro projeto: no <strong>@{handle}</strong> eu explico tecnologia do jeito que eu queria que tivessem me explicado. Clique num post para ver o carrossel inteiro.
            </p>
            <a className="btn lab-btn" href={url} target="_blank" rel="noreferrer">
              <Plus size={18} aria-hidden="true" /> Seguir
            </a>
          </div>
        </header>

        <ul className="lab-stories" aria-label="Destaques">
          {stories.map((s) => (
            <li key={s.id}>
              <button onClick={() => setOpen({ id: s.id, start: 0 })} aria-label={`Abrir destaque: ${s.title}`} data-cursor="abrir">
                <span className="lab-story-ring">
                  <img src={s.cover} alt="" loading="lazy" />
                </span>
                <span>{s.label}</span>
              </button>
            </li>
          ))}
        </ul>

        <div className="lab-posts">
          {posts.map((p, i) => (
            <PostStack key={p.id} post={p} index={i} onOpen={(id, start) => setOpen({ id, start })} reducedMotion={reducedMotion} />
          ))}
        </div>
      </div>

      <AnimatePresence>{post && <Viewer key={post.id} post={post} start={open.start} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  )
}
