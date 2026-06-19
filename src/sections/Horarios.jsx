import { MapPin, Phone } from 'lucide-react'
import useStatus from '../lib/useStatus'
import { HORARIOS, DIFERENCIAIS, EMPRESA } from '../data'

const MAPS_QUERY = encodeURIComponent(
  'R. Rio Paraná, 338 - Piso superior - Jardim Santo Amaro, Cambé - PR, 86185-300'
)

export default function Horarios() {
  const status = useStatus()

  return (
    <section
      id="horarios"
      data-chapter="light"
      data-particles="0"
      className="relative py-28 md:py-36"
    >
      <div className="court-line court-line-h top-0" />
      <div className="mx-auto grid max-w-7xl gap-14 px-5 md:grid-cols-2 md:px-8" id="contato">
        <div>
          <p className="font-mono text-xs tracking-[0.3em] text-muted">07 — HORÁRIOS</p>
          <h2 className="mt-4 font-display text-5xl uppercase leading-none text-brand md:text-6xl">
            Porta aberta
          </h2>

          <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-brand/15 px-4 py-2 font-mono text-[11px] tracking-[0.15em] text-brand">
            <span className={`status-dot h-2 w-2 rounded-full ${status.aberto ? 'bg-signal' : 'bg-muted'}`} />
            {status.label}
          </span>

          <table className="mt-8 w-full font-mono text-sm">
            <tbody>
              {HORARIOS.map((h) => (
                <tr key={h.dias} className="border-b border-brand/10">
                  <td className="py-4 pr-4 text-[11px] tracking-[0.15em] text-muted">
                    {h.dias.toUpperCase()}
                    {h.confirmar && <span className="ml-2 text-[9px] text-muted/70">*</span>}
                  </td>
                  <td className="py-4 text-right font-bold text-brand">
                    {h.abre ? `${h.abre} — ${h.fecha}` : 'FECHADO'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
            {DIFERENCIAIS.map((d) => (
              <li key={d} className="flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] text-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand-accent)]" aria-hidden="true" />
                {d.toUpperCase()}
              </li>
            ))}
          </ul>

          <div className="mt-10 space-y-4">
            <p className="flex items-start gap-3 text-sm text-brand">
              <MapPin size={18} className="mt-0.5 shrink-0 text-[var(--brand-accent)]" aria-hidden="true" />
              {EMPRESA.endereco} — CEP {EMPRESA.cep}
            </p>
            <p className="flex items-center gap-3 text-sm text-brand">
              <Phone size={18} className="shrink-0 text-[var(--brand-accent)]" aria-hidden="true" />
              {EMPRESA.telefone}
            </p>
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${MAPS_QUERY}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-full border border-brand/20 px-6 py-3 font-mono text-[11px] font-bold tracking-[0.12em] text-brand transition-colors hover:bg-brand hover:text-surface"
            >
              TRAÇAR ROTA
            </a>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-brand/10">
          <iframe
            title="Mapa: Academia Sport Life, Rua Rio Paraná 338, Cambé PR"
            src={`https://www.google.com/maps?q=${MAPS_QUERY}&output=embed`}
            className="h-full min-h-[420px] w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  )
}
