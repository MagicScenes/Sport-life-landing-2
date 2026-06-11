import { useEffect, useRef, useState } from 'react'
import Magnetic from '../lib/Magnetic'
import { WA_LINKS } from '../data'

const FICHA = [
  'FICHA DE AVALIAÇÃO — SPORT LIFE',
  '--------------------------------',
  'ALUNO(A) ........ SEU NOME AQUI',
  'OBJETIVO DO CICLO ... DEFINIR COM VOCÊ',
  'DOBRAS CUTÂNEAS ..... 7 PONTOS',
  'PERÍMETROS .......... 10 MEDIDAS',
  'ANAMNESE ............ COMPLETA',
  'REAVALIAÇÃO ......... A CADA CICLO',
  '--------------------------------',
  'STATUS: PRONTO PARA COMEÇAR ▮',
]

export default function Avaliacao() {
  const rootRef = useRef(null)
  const [linhas, setLinhas] = useState(0)

  // Ficha se preenche com animação de digitação ao entrar na viewport
  useEffect(() => {
    const el = rootRef.current
    if (!el) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setLinhas(FICHA.length)
      return
    }
    let interval
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !interval) {
          interval = setInterval(() => {
            setLinhas((n) => {
              if (n >= FICHA.length) { clearInterval(interval); return n }
              return n + 1
            })
          }, 180)
        }
      },
      { threshold: 0.35 }
    )
    obs.observe(el)
    return () => { obs.disconnect(); clearInterval(interval) }
  }, [])

  return (
    <section
      id="avaliacao"
      ref={rootRef}
      data-chapter="dark"
      data-particles="0.5"
      className="relative py-28 md:py-40"
    >
      <div className="court-line court-line-h top-0" />
      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-14 px-5 md:grid-cols-2 md:px-8">
        <div>
          <p className="font-mono text-xs tracking-[0.3em] text-surface/50">03 — AVALIAÇÃO FÍSICA</p>
          <h2 className="mt-4 font-display text-5xl uppercase leading-none text-surface md:text-6xl">
            O ponto de <span className="text-accent">partida</span>
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-surface/70">
            Aqui ninguém recebe ficha genérica. Todo aluno começa com uma
            avaliação física completa — dobras, perímetros, anamnese e
            objetivo definido junto com você — e reavalia a cada ciclo para
            o treino evoluir junto com o corpo.
          </p>
          <div className="mt-8">
            <Magnetic>
              <a
                href={WA_LINKS.avaliacao}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="VER"
                className="inline-block rounded-full bg-accent px-8 py-4 font-mono text-xs font-bold tracking-[0.12em] text-brand"
              >
                AGENDAR MINHA AVALIAÇÃO
              </a>
            </Magnetic>
          </div>
        </div>

        <div
          className="rounded-xl border border-surface/15 bg-brand/60 p-6 font-mono text-[13px] leading-7 text-surface/85 shadow-2xl backdrop-blur md:p-8"
          aria-label="Exemplo de ficha de avaliação"
        >
          {FICHA.slice(0, linhas).map((l, i) => (
            <p key={i} className={i === FICHA.length - 1 ? 'text-accent' : ''}>
              {l}
            </p>
          ))}
          {linhas < FICHA.length && <span className="animate-pulse text-accent">▮</span>}
        </div>
      </div>
    </section>
  )
}
