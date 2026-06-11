import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MODALIDADES, WA_LINKS } from '../data'

gsap.registerPlugin(ScrollTrigger)

export default function Modalidades() {
  const rootRef = useRef(null)
  const previewRef = useRef(null)
  const [aberta, setAberta] = useState(null)
  const [preview, setPreview] = useState(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.mod-row',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.06,
          scrollTrigger: { trigger: rootRef.current, start: 'top 70%' },
        }
      )
    }, rootRef)
    return () => ctx.revert()
  }, [])

  // Preview de foto flutuando junto ao cursor (desktop)
  useEffect(() => {
    if (!matchMedia('(pointer: fine)').matches) return
    const el = previewRef.current
    if (!el) return
    const xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' })
    const move = (e) => { xTo(e.clientX + 24); yTo(e.clientY - 110) }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [])

  return (
    <section
      id="modalidades"
      ref={rootRef}
      data-chapter="light"
      data-particles="0.3"
      className="relative py-28 md:py-36"
    >
      <div className="court-line court-line-h top-0" />
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <p className="font-mono text-xs tracking-[0.3em] text-muted">01 — MODALIDADES</p>
        <h2 className="mt-4 font-display text-5xl uppercase leading-none text-brand md:text-7xl">
          Grade <span className="text-[var(--brand-accent)] brightness-[0.78]">viva</span>
        </h2>

        <ul className="mt-14 border-t border-brand/10">
          {MODALIDADES.map((m, i) => {
            const isOpen = aberta === i
            return (
              <li key={m.nome} className="mod-row border-b border-brand/10">
                <button
                  onClick={() => setAberta(isOpen ? null : i)}
                  onMouseEnter={() => setPreview(i)}
                  onMouseLeave={() => setPreview(null)}
                  data-cursor="VER"
                  aria-expanded={isOpen}
                  className="group flex w-full items-baseline gap-5 py-6 text-left md:gap-10 md:py-8"
                >
                  <span className="font-mono text-xs text-muted">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="font-display text-3xl uppercase text-brand transition-colors group-hover:text-[var(--brand-accent)] md:text-5xl">
                    {m.nome}
                  </span>
                  <span className="ml-auto hidden font-mono text-[10px] tracking-[0.2em] text-muted md:block">
                    {m.categoria}
                  </span>
                  <span
                    className={`font-display text-2xl text-muted transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}
                    aria-hidden="true"
                  >
                    +
                  </span>
                </button>

                <div
                  className="grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]"
                  style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
                >
                  <div className="overflow-hidden">
                    <div className="grid gap-8 pb-10 pl-9 md:grid-cols-[1fr_1fr_auto] md:pl-16">
                      <div>
                        <p className="text-sm leading-relaxed text-muted">{m.descricao}</p>
                        <p className="mt-4 text-sm font-medium text-brand">{m.paraQuem}</p>
                      </div>
                      <div className="font-mono text-xs tracking-wider text-muted">
                        <p className="text-[10px] tracking-[0.25em]">HORÁRIOS TÍPICOS</p>
                        <p className="mt-2 text-brand">{m.horarios}</p>
                      </div>
                      <a
                        href={WA_LINKS.modalidade(m.nome)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="h-fit self-end rounded-full border border-brand/20 px-6 py-3 font-mono text-[11px] font-bold tracking-[0.12em] text-brand transition-colors hover:border-transparent hover:bg-accent"
                      >
                        QUERO EXPERIMENTAR
                      </a>
                    </div>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </div>

      {/* Preview flutuante (desktop, segue o cursor) */}
      <div
        ref={previewRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-40 hidden h-44 w-64 overflow-hidden rounded-lg transition-opacity duration-300 md:block ${
          preview !== null && aberta === null ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {MODALIDADES.map((m, i) => (
          <img
            key={m.nome}
            src={m.img}
            alt=""
            loading="lazy"
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-200 ${
              preview === i ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
      </div>
    </section>
  )
}
