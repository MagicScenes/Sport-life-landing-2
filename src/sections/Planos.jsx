import { Check } from 'lucide-react'
import Magnetic from '../lib/Magnetic'
import { PLANOS, PLANOS_BENEFICIOS, PLANOS_PAGAMENTO, WA_LINKS } from '../data'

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
        <p className="mt-4 max-w-xl text-sm text-muted">
          Quanto maior o plano, menor o valor por mês. {PLANOS_PAGAMENTO}
        </p>

        <div className="mt-14 grid gap-5 grid-cols-2 lg:grid-cols-5">
          {PLANOS.map((p) => (
            <article
              key={p.nome}
              className={`relative flex flex-col rounded-xl border p-6 ${
                p.destaque
                  ? 'border-accent bg-brand text-surface lg:-translate-y-3'
                  : 'border-brand/10 bg-surface text-brand'
              }`}
            >
              {p.selo && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-accent px-3 py-1 font-mono text-[9px] font-bold tracking-[0.12em] text-brand">
                  {p.selo}
                </span>
              )}
              <h3 className="font-display text-2xl uppercase">{p.nome}</h3>
              <p className={`mt-3 font-display text-4xl leading-none ${p.destaque ? 'text-accent' : 'text-brand'}`}>
                {p.preco}
                <span className="ml-1 align-baseline font-mono text-xs font-normal text-muted">/mês</span>
              </p>
              <p className={`mt-2 font-mono text-[11px] tracking-wider ${p.destaque ? 'text-surface/60' : 'text-muted'}`}>
                {p.total}
              </p>
              <a
                href={WA_LINKS.plano(p.nome)}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-6 rounded-full py-3 text-center font-mono text-[10px] font-bold tracking-[0.12em] transition-transform hover:scale-[1.03] ${
                  p.destaque ? 'bg-accent text-brand' : 'border border-brand/20 text-brand hover:bg-brand hover:text-surface'
                }`}
              >
                QUERO ESTE
              </a>
            </article>
          ))}
        </div>

        {/* Benefícios inclusos em todos os planos */}
        <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
          {PLANOS_BENEFICIOS.map((b) => (
            <li key={b} className="flex items-center gap-2 text-sm text-muted">
              <Check size={16} className="shrink-0 text-[var(--brand-accent)]" aria-hidden="true" />
              {b}
            </li>
          ))}
        </ul>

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
