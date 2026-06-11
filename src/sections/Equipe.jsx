import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { EQUIPE, CONTADORES } from '../data'

gsap.registerPlugin(ScrollTrigger)

export default function Equipe() {
  const rootRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Contadores de ritmo: desaceleram no final, como última repetição
      gsap.utils.toArray('.contador').forEach((el) => {
        const alvo = parseInt(el.dataset.valor, 10)
        const obj = { val: 0 }
        gsap.to(obj, {
          val: alvo,
          duration: 2.2,
          ease: 'power3.out',
          snap: { val: 1 },
          scrollTrigger: { trigger: el, start: 'top 85%' },
          onUpdate: () => { el.textContent = obj.val },
        })
      })
    }, rootRef)
    return () => ctx.revert()
  }, [])

  const f = EQUIPE.fundadora

  return (
    <section
      id="equipe"
      ref={rootRef}
      data-chapter="light"
      data-particles="0"
      className="relative py-28 md:py-36"
    >
      <div className="court-line court-line-h top-0" />
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <p className="font-mono text-xs tracking-[0.3em] text-muted">04 — EQUIPE</p>
        <h2 className="mt-4 font-display text-5xl uppercase leading-none text-brand md:text-7xl">
          Quem cuida de você
        </h2>

        <div className="mt-14 grid items-center gap-12 md:grid-cols-[2fr_3fr]">
          <figure className="overflow-hidden rounded-xl">
            <img
              src={f.img}
              alt={`Retrato de ${f.nome}, fundadora da Academia Sport Life`}
              loading="lazy"
              className="aspect-[3/4] w-full object-cover grayscale-[25%]"
            />
          </figure>
          <div>
            <blockquote className="border-l-2 border-accent pl-6 text-2xl font-medium leading-snug text-brand md:text-3xl">
              “{f.citacao}”
            </blockquote>
            <p className="mt-6 font-display text-2xl uppercase text-brand">{f.nome}</p>
            <p className="mt-1 font-mono text-[11px] tracking-[0.2em] text-muted">{f.funcao}</p>
            <p className="mt-1 text-sm text-muted">{f.especialidade}</p>
            <p className="mt-6 max-w-lg text-sm leading-relaxed text-muted">
              Dona presente no salão todos os dias. A filosofia da casa é
              atendimento próximo: treino ajustado na hora, correção de
              execução e evolução acompanhada de perto.
            </p>
          </div>
        </div>

        <ul className="mt-16 grid gap-px overflow-hidden rounded-xl bg-brand/10 sm:grid-cols-3">
          {EQUIPE.professores.map((p, i) => (
            <li key={i} className="bg-surface p-6">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand font-display text-xl text-accent">
                {p.nome.charAt(0)}
              </div>
              <p className="mt-4 font-semibold text-brand">{p.nome}</p>
              <p className="mt-1 font-mono text-[10px] tracking-[0.2em] text-muted">{p.funcao}</p>
              <p className="mt-1 text-xs text-muted">{p.especialidade}</p>
            </li>
          ))}
        </ul>

        <div className="mt-20 grid gap-10 border-t border-brand/10 pt-12 sm:grid-cols-3">
          {CONTADORES.map((c) => (
            <div key={c.rotulo}>
              <p className="font-display text-6xl text-brand">
                <span className="contador" data-valor={c.valor}>0</span>
                <span className="text-[var(--brand-accent)] brightness-[0.78]">{c.sufixo}</span>
              </p>
              <p className="mt-2 font-mono text-[10px] tracking-[0.25em] text-muted">{c.rotulo}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
