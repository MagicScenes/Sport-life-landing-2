import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ESTRUTURA } from '../data'

const PALAVRAS = ['musculação', 'força', 'avaliação', 'energia']

// Linha de EKG com dois picos, desenhada por stroke-dashoffset
const EKG_PATH =
  'M0,60 L120,60 L140,52 L160,60 L185,60 L195,10 L205,95 L215,60 L260,60 L285,48 L310,60 L420,60 L440,52 L460,60 L485,60 L495,10 L505,95 L515,60 L560,60 L585,48 L610,60 L720,60'

export default function Preloader({ onDone }) {
  const rootRef = useRef(null)
  const pathRef = useRef(null)
  const [progress, setProgress] = useState(0)
  const [palavra, setPalavra] = useState(0)
  const doneRef = useRef(false)

  useEffect(() => {
    // Não repete na sessão
    if (sessionStorage.getItem('sl-preloaded')) {
      gsap.to(rootRef.current, {
        autoAlpha: 0,
        duration: 0.3,
        onComplete: () => onDone(),
      })
      return
    }

    document.body.style.overflow = 'hidden'
    const wordId = setInterval(() => setPalavra((p) => (p + 1) % PALAVRAS.length), 350)

    // Progresso REAL: fontes + decode das imagens críticas
    let target = 0
    let shown = 0
    let raf
    const criticas = ESTRUTURA.slice(0, 3).map((e) => e.img)
    const tasks = [
      document.fonts.ready,
      ...criticas.map((src) => {
        const img = new Image()
        img.src = src
        return img.decode().catch(() => {})
      }),
    ]
    let done = 0
    tasks.forEach((t) => t.then(() => { done++; target = (done / tasks.length) * 100 }))

    const len = pathRef.current?.getTotalLength() ?? 1000
    if (pathRef.current) {
      pathRef.current.style.strokeDasharray = len
      pathRef.current.style.strokeDashoffset = len
    }

    const finish = () => {
      if (doneRef.current) return
      doneRef.current = true
      clearInterval(wordId)
      sessionStorage.setItem('sl-preloaded', '1')
      // pico final + cortina lateral
      const tl = gsap.timeline({
        onComplete: () => {
          document.body.style.overflow = ''
          onDone()
        },
      })
      tl.to(pathRef.current, { strokeDashoffset: 0, duration: 0.25, ease: 'power2.in' })
        .to(rootRef.current, {
          clipPath: 'inset(0 0 0 100%)',
          duration: 1.1,
          ease: 'power4.inOut',
        })
        .set(rootRef.current, { display: 'none' })
    }

    const tick = () => {
      shown += (target - shown) * 0.08
      const val = Math.round(shown)
      setProgress(val)
      if (pathRef.current) {
        pathRef.current.style.strokeDashoffset = len - (len * shown * 0.9) / 100
      }
      if (shown > 99.2) {
        setProgress(100)
        finish()
        return
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    // trava de segurança: nunca prender o usuário por mais de 6s
    const safety = setTimeout(() => { target = 100 }, 6000)

    return () => {
      cancelAnimationFrame(raf)
      clearInterval(wordId)
      clearTimeout(safety)
      document.body.style.overflow = ''
    }
  }, [onDone])

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-brand"
      style={{ clipPath: 'inset(0 0 0 0)' }}
      aria-label="Carregando"
    >
      <svg viewBox="0 0 720 110" className="w-[78vw] max-w-[560px]" aria-hidden="true">
        <path
          ref={pathRef}
          d={EKG_PATH}
          fill="none"
          stroke="var(--brand-accent)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <div className="mt-10 flex items-baseline gap-6 font-mono text-surface">
        <span className="text-xs tracking-[0.3em] text-muted">AQUECENDO</span>
        <span className="text-5xl font-bold tabular-nums text-accent">{progress}</span>
        <span className="w-28 text-xs tracking-[0.2em] text-muted" aria-hidden="true">
          {PALAVRAS[palavra].toUpperCase()}
        </span>
      </div>
    </div>
  )
}
