import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const TEXTO = [
  'Academia', 'boa', 'não', 'é', 'a', 'que', 'tem', 'mais', 'máquina.', 'É', 'a',
  'que', { t: 'conhece', k: true }, { t: 'seu', k: true }, { t: 'nome,', k: true },
  'monta', 'seu', 'treino', 'a', 'partir', 'de', 'uma',
  { t: 'avaliação', k: true }, { t: 'de', k: true }, { t: 'verdade', k: true },
  'e', 'tem', 'horário', 'que', 'cabe', 'na', 'sua', 'vida.', 'É', 'assim',
  'desde', 'o', { t: 'primeiro', k: true }, { t: 'dia', k: true },
  'aqui', 'na', { t: 'Sport', k: true }, { t: 'Life.', k: true },
]

export default function Manifesto() {
  const rootRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
      const words = rootRef.current.querySelectorAll('.mani-word')
      if (reduced) {
        gsap.set(words, { opacity: 1 })
        return
      }
      gsap.fromTo(
        words,
        { opacity: 0.13 },
        {
          opacity: 1,
          stagger: 0.04,
          ease: 'none',
          scrollTrigger: {
            trigger: rootRef.current,
            start: 'top top',
            end: '+=140%',
            scrub: 0.4,
            pin: true,
          },
        }
      )
    }, rootRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      id="manifesto"
      ref={rootRef}
      data-chapter="light"
      data-particles="0.1"
      className="relative flex min-h-screen items-center"
    >
      <div className="court-line court-line-h bottom-[12%]" />
      <div className="mx-auto max-w-4xl px-5 md:px-8">
        <p className="font-sans text-3xl font-semibold leading-snug md:text-5xl md:leading-snug">
          {TEXTO.map((w, i) => {
            const word = typeof w === 'string' ? w : w.t
            const key = typeof w === 'object' && w.k
            return (
              <span
                key={i}
                className={`mani-word ${key ? 'text-[var(--brand-accent)] brightness-[0.72]' : 'text-brand'}`}
              >
                {word}{' '}
              </span>
            )
          })}
        </p>
      </div>
    </section>
  )
}
