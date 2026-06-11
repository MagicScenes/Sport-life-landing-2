import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import Magnetic from '../lib/Magnetic'
import { WA_LINKS, TICKER_ITENS } from '../data'

const LINHAS = [
  ['SUA VIDA EM'],
  ['MOVIMENTO,', true],
  ['TODOS OS DIAS.'],
]

export default function Hero({ loaded }) {
  const rootRef = useRef(null)

  useEffect(() => {
    if (!loaded) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-line > span',
        { yPercent: 110 },
        { yPercent: 0, duration: 1.1, ease: 'power3.out', stagger: 0.12, delay: 0.15 }
      )
      gsap.fromTo(
        '.hero-fade',
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.12, delay: 0.7 }
      )
    }, rootRef)
    return () => ctx.revert()
  }, [loaded])

  return (
    <section
      id="hero"
      ref={rootRef}
      data-chapter="dark"
      data-particles="1"
      className="relative flex min-h-[100dvh] flex-col justify-end overflow-hidden"
    >
      <div className="court-line court-line-h top-[22%]" />
      <div className="court-line court-line-v left-[8%] hidden md:block" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-28 md:px-8 md:pb-32">
        <h1 className="font-display uppercase leading-[0.95] text-surface">
          {LINHAS.map(([texto, accent], i) => (
            <span key={i} className="hero-line block overflow-hidden text-[13vw] md:text-[7.5vw]">
              <span className={`block ${accent ? 'text-accent' : ''}`}>{texto}</span>
            </span>
          ))}
        </h1>

        <p className="hero-fade mt-6 max-w-xl text-base leading-relaxed text-surface/70 md:text-lg">
          Musculação, funcional, jump e zumba em um só lugar, com avaliação
          física e equipe presente. Das 05h às 22h, no Jardim Santo Amaro.
        </p>

        <div className="hero-fade mt-8 flex flex-wrap items-center gap-4">
          <Magnetic>
            <a
              href={WA_LINKS.experimental}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="VER"
              className="wa-wave relative inline-block rounded-full bg-accent px-8 py-4 font-mono text-xs font-bold tracking-[0.12em] text-brand"
            >
              <span aria-hidden="true" className="wa-ring-1 absolute inset-0 rounded-full border border-accent" />
              <span aria-hidden="true" className="wa-ring-2 absolute inset-0 rounded-full border border-accent" />
              AGENDAR AULA EXPERIMENTAL
            </a>
          </Magnetic>
          <a
            href="#modalidades"
            className="rounded-full border border-surface/30 px-8 py-4 font-mono text-xs tracking-[0.12em] text-surface transition-colors hover:border-accent hover:text-accent"
          >
            VER MODALIDADES
          </a>
        </div>
      </div>

      {/* Ticker infinito */}
      <div className="hero-fade relative z-10 border-t border-surface/10 py-4" aria-hidden="true">
        <div className="ticker-track">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-center">
              {TICKER_ITENS.map((item) => (
                <span key={`${dup}-${item}`} className="flex items-center font-mono text-xs tracking-[0.25em] text-surface/50">
                  <span className="px-6">{item}</span>
                  <span className="text-accent">●</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
