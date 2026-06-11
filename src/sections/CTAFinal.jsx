import { Instagram, Phone } from 'lucide-react'
import Magnetic from '../lib/Magnetic'
import { WA_LINKS, EMPRESA } from '../data'

export default function CTAFinal() {
  return (
    <section
      id="cta-final"
      data-chapter="dark"
      data-particles="1"
      className="relative flex min-h-screen items-center justify-center py-28 text-center"
    >
      <div className="relative z-10 mx-auto max-w-3xl px-5">
        {/* CONFIRMAR COM CLIENTE: política de aula experimental gratuita.
            Se não houver, trocar o título para "Comece pela avaliação". */}
        <h2 className="font-display text-5xl uppercase leading-tight text-surface md:text-7xl">
          Seu primeiro treino é <span className="text-accent">por nossa conta.</span>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-base text-surface/70">
          Chega de adiar. Manda um oi no WhatsApp, agenda sua aula
          experimental e vem conhecer a Sport Life de dentro.
        </p>

        <div className="mt-12">
          <Magnetic strength={14}>
            <a
              href={WA_LINKS.experimental}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="VER"
              className="wa-wave relative inline-block rounded-full bg-accent px-12 py-6 font-mono text-sm font-bold tracking-[0.12em] text-brand md:px-16 md:py-7 md:text-base"
            >
              <span aria-hidden="true" className="wa-ring-1 absolute inset-0 rounded-full border-2 border-accent" />
              <span aria-hidden="true" className="wa-ring-2 absolute inset-0 rounded-full border-2 border-accent" />
              AGENDAR PELO WHATSAPP
            </a>
          </Magnetic>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-6 font-mono text-xs tracking-[0.15em] text-surface/60">
          <a href={`tel:+554332511500`} className="flex items-center gap-2 transition-colors hover:text-accent">
            <Phone size={14} aria-hidden="true" /> {EMPRESA.telefone}
          </a>
          <a
            href={EMPRESA.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 transition-colors hover:text-accent"
          >
            <Instagram size={14} aria-hidden="true" /> {EMPRESA.instagram}
          </a>
        </div>
      </div>
    </section>
  )
}
