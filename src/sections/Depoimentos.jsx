import { useEffect, useRef } from 'react'
import { DEPOIMENTOS } from '../data'

// Carrossel arrastável com inércia (sem setas genéricas)
export default function Depoimentos() {
  const trackRef = useRef(null)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    let x = 0
    let vel = 0
    let dragging = false
    let lastX = 0
    let raf

    const bounds = () => Math.max(0, track.scrollWidth - track.parentElement.clientWidth)

    const apply = () => {
      const max = bounds()
      x = Math.max(-max, Math.min(0, x))
      track.style.transform = `translateX(${x}px)`
    }

    const down = (e) => {
      dragging = true
      lastX = e.clientX
      vel = 0
      track.style.transition = 'none'
    }
    const move = (e) => {
      if (!dragging) return
      const dx = e.clientX - lastX
      lastX = e.clientX
      x += dx
      vel = dx
      apply()
    }
    const up = () => {
      if (!dragging) return
      dragging = false
      const decay = () => {
        vel *= 0.94
        x += vel
        apply()
        if (Math.abs(vel) > 0.3) raf = requestAnimationFrame(decay)
      }
      raf = requestAnimationFrame(decay)
    }

    track.addEventListener('pointerdown', down)
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    return () => {
      cancelAnimationFrame(raf)
      track.removeEventListener('pointerdown', down)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
    }
  }, [])

  return (
    <section
      id="depoimentos"
      data-chapter="light"
      data-particles="0"
      className="relative overflow-hidden py-28 md:py-36"
    >
      <div className="court-line court-line-h top-0" />
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <p className="font-mono text-xs tracking-[0.3em] text-muted">06 — DEPOIMENTOS</p>
        <h2 className="mt-4 font-display text-5xl uppercase leading-none text-brand md:text-7xl">
          Vozes do salão
        </h2>
        <p className="mt-4 font-mono text-[10px] tracking-[0.25em] text-muted">← ARRASTE PARA LER →</p>
      </div>

      <div className="mt-12 overflow-hidden px-5 md:px-8" data-cursor="ARRASTE">
        <div
          ref={trackRef}
          className="flex w-max touch-pan-y select-none gap-6"
          style={{ cursor: 'grab' }}
        >
          {DEPOIMENTOS.map((d, i) => (
            <blockquote
              key={i}
              className="w-[82vw] max-w-md shrink-0 rounded-xl border border-brand/10 bg-surface p-8"
            >
              <p className="text-lg font-medium leading-relaxed text-brand">“{d.texto}”</p>
              <footer className="mt-6">
                <p className="font-semibold text-brand">{d.nome}</p>
                <p className="mt-1 font-mono text-[10px] tracking-[0.18em] text-muted">{d.meta}</p>
                <div className="rating-bar mt-4 w-full rounded-full" aria-label={`Avaliação: ${Math.round(d.nota * 5)} de 5`}>
                  <span style={{ width: `${d.nota * 100}%` }} />
                </div>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
