import { useEffect, useRef } from 'react'

/* Vídeo que toca sozinho também no iPhone: o Safari só deixa tocar sem toque
   se o atributo "muted" estiver no HTML, e o React não escreve esse atributo. */
export default function AutoVideo({ muted = true, ...props }) {
  const ref = useRef(null)
  useEffect(() => {
    const v = ref.current
    if (!v) return
    v.muted = muted
    if (muted) v.setAttribute('muted', '')
    else v.removeAttribute('muted')
    const p = v.play()
    if (p && p.catch) p.catch(() => {})
  }, [muted, props.src])
  return <video ref={ref} autoPlay loop playsInline webkit-playsinline="true" muted={muted} {...props} />
}
