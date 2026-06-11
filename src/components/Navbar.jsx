import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import useStatus from '../lib/useStatus'
import Magnetic from '../lib/Magnetic'
import { NAV_LINKS, WA_LINKS, EMPRESA } from '../data'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const status = useStatus()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled && !open
          ? 'bg-surface/85 backdrop-blur-md border-b border-brand/10'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
        <a
          href="#hero"
          className={`font-display text-xl tracking-wide transition-colors ${
            scrolled && !open ? 'text-brand' : 'text-surface'
          }`}
        >
          SPORT<span className="text-accent">LIFE</span>
        </a>

        <ul className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={`font-mono text-[11px] tracking-[0.18em] transition-colors hover:text-accent ${
                  scrolled ? 'text-brand' : 'text-surface'
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <span
            className={`hidden items-center gap-2 rounded-full border px-3 py-1.5 font-mono text-[10px] tracking-[0.15em] sm:flex ${
              scrolled ? 'border-brand/15 text-brand' : 'border-surface/25 text-surface'
            }`}
          >
            <span
              className={`status-dot h-1.5 w-1.5 rounded-full ${
                status.aberto ? 'bg-signal' : 'bg-muted'
              }`}
            />
            {status.label}
          </span>

          <Magnetic>
            <a
              href={WA_LINKS.experimental}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="VER"
              className="hidden rounded-full bg-accent px-5 py-2.5 font-mono text-[11px] font-bold tracking-[0.12em] text-brand transition-transform hover:scale-[1.03] lg:inline-block"
            >
              AULA EXPERIMENTAL
            </a>
          </Magnetic>

          <button
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={open}
            className={`lg:hidden ${open || !scrolled ? 'text-surface' : 'text-brand'}`}
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </nav>

      {/* Menu mobile fullscreen em cortina */}
      <div
        className={`fixed inset-0 z-[-1] flex flex-col justify-between bg-brand px-6 pb-8 pt-28 transition-[clip-path] duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] lg:hidden ${
          open ? '[clip-path:inset(0_0_0_0)]' : '[clip-path:inset(0_0_100%_0)] pointer-events-none'
        }`}
      >
        <ul className="space-y-2">
          {NAV_LINKS.map((l, i) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="font-display text-5xl uppercase leading-tight text-surface transition-colors hover:text-accent"
                style={{ transitionDelay: `${i * 40}ms` }}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href={WA_LINKS.experimental}
          target="_blank"
          rel="noopener noreferrer"
          className="block rounded-full bg-accent py-4 text-center font-mono text-sm font-bold tracking-[0.12em] text-brand"
        >
          WHATSAPP · {EMPRESA.whatsapp}
        </a>
      </div>
    </header>
  )
}
