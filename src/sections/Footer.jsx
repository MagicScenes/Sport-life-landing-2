import useStatus from '../lib/useStatus'
import { NAV_LINKS, EMPRESA, WA_LINKS } from '../data'

export default function Footer() {
  const status = useStatus()

  return (
    <footer
      data-particles="0"
      className="relative z-10 rounded-t-[3rem] bg-brand px-5 pb-10 pt-20 text-surface md:px-8"
    >
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-4">
        <div>
          <img
            src="/logo-sportlife.png"
            alt="Academia Sport Life"
            className="h-14 w-auto rounded-md"
          />
          <p className="mt-4 max-w-[24ch] text-sm text-surface/60">
            Sua vida em movimento, todos os dias. A academia de musculação do
            Jardim Santo Amaro.
          </p>
        </div>

        <nav aria-label="Navegação do rodapé">
          <p className="font-mono text-[10px] tracking-[0.25em] text-surface/40">NAVEGAÇÃO</p>
          <ul className="mt-4 space-y-2">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="font-mono text-xs tracking-[0.15em] text-surface/70 transition-colors hover:text-accent">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="font-mono text-[10px] tracking-[0.25em] text-surface/40">CONTATO</p>
          <ul className="mt-4 space-y-2 text-sm text-surface/70">
            <li>{EMPRESA.endereco}</li>
            <li>CEP {EMPRESA.cep}</li>
            <li>{EMPRESA.telefone}</li>
            <li>
              <a href={WA_LINKS.experimental} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-accent">
                WhatsApp {EMPRESA.whatsapp}
              </a>
            </li>
            <li>
              <a href={EMPRESA.instagramUrl} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-accent">
                {EMPRESA.instagram}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="font-mono text-[10px] tracking-[0.25em] text-surface/40">FUNCIONAMENTO</p>
          <p className="mt-4 font-mono text-xs leading-6 text-surface/70">
            SEG–QUI · 05H–23H
            <br />
            SEX · 05H–22H
            <br />
            SÁB · 08H–13H30
            <br />
            DOM · 09H–12H
          </p>
          <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-surface/15 px-3 py-1.5 font-mono text-[10px] tracking-[0.15em] text-surface/80">
            <span className={`status-dot h-1.5 w-1.5 rounded-full ${status.aberto ? 'bg-signal' : 'bg-surface/30'}`} />
            {status.aberto ? 'ACADEMIA EM OPERAÇÃO' : status.label}
          </p>
        </div>
      </div>

      <div className="mx-auto mt-16 flex max-w-7xl flex-col items-start justify-between gap-3 border-t border-surface/10 pt-6 font-mono text-[10px] tracking-[0.15em] text-surface/40 md:flex-row">
        <p>ACADEMIA SPORT LIFE © 2026</p>
        <p>SITE POR AETHEL CHIMERA</p>
      </div>
    </footer>
  )
}
