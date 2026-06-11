import { Check } from 'lucide-react'
import Magnetic from '../lib/Magnetic'
import { PLANOS, WA_LINKS } from '../data'

export default function Planos() {
  return (
    <section
      id="planos"
      data-chapter="light"
      data-particles="0"
      className="relative py-28 md:py-36"
    >
      <div className="court-line court-line-h top-0" />
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <p className="font-mono text-xs tracking-[0.3em] text-muted">05 — PLANOS</p>
        <h2 className="mt-4 font-display text-5xl uppercase leading-none text-brand md:text-7xl">
          Planos e convênios
        </h2>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {PLANOS.map((p) => (
            <article
              key={p.nome}
              className={`relative flex flex-col rounded-xl border p-8 ${
                p.destaque
                  ? 'border-accent bg-brand text-surface md:-translate-y-3'
                  : 'border-brand/10 bg-surface text-brand'
              }`}
            >
              {p.selo && (
                <span className="absolute -top-3 left-8 rounded-full bg-accent px-3 py-1 font-mono text-[9px] font-bold tracking-[0.15em] text-brand">
                  {p.selo}
                </span>
              )}
              <h3 className="font-display text-3xl uppercase">{p.nome}</h3>
              <p className={`mt-4 font-mono text-2xl font-bold ${p.destaque ? 'text-accent' : 'text-brand'}`}>
                {p.preco}
              </p>
              <ul className="mt-6 flex-1 space-y-3">
                {p.beneficios.map((b) => (
                  <li key={b} className={`flex items-start gap-2 text-sm ${p.destaque ? 'text-surface/80' : 'text-muted'}`}>
                    <Check size={16} className="mt-0.5 shrink-0 text-[var(--brand-accent)]" aria-hidden="true" />
                    {b}
                  </li>
                ))}
              </ul>
              <a
                href={WA_LINKS.planos}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-8 rounded-full py-3.5 text-center font-mono text-[11px] font-bold tracking-[0.12em] transition-transform hover:scale-[1.02] ${
                  p.destaque ? 'bg-accent text-brand' : 'border border-brand/20 text-brand hover:bg-brand hover:text-surface'
                }`}
              >
                CONSULTAR VALOR
              </a>
            </article>
          ))}
        </div>

        {/* Wellhub */}
        <div className="mt-10 flex flex-col items-start gap-6 rounded-xl border-2 border-dashed border-accent/60 bg-accent/[0.06] p-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-2xl uppercase text-brand">
              Tem <span className="text-[var(--brand-accent)] brightness-[0.72]">Wellhub</span> pela sua empresa?
            </p>
            <p className="mt-2 text-sm text-muted">
              Seu plano Starter já entra aqui. É só apresentar o app na recepção.
            </p>
          </div>
          <Magnetic>
            <a
              href={WA_LINKS.planos}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-brand px-7 py-3.5 font-mono text-[11px] font-bold tracking-[0.12em] text-surface"
            >
              SOU WELLHUB
            </a>
          </Magnetic>
        </div>
      </div>
    </section>
  )
}
