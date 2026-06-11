import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ESTRUTURA } from '../data'

gsap.registerPlugin(ScrollTrigger)

function Card({ item }) {
  const ref = useRef(null)

  // Inclinação 3D ao mouse
  useEffect(() => {
    const el = ref.current
    if (!el || !matchMedia('(pointer: fine)').matches) return
    const move = (e) => {
      const r = el.getBoundingClientRect()
      const rx = ((e.clientY - r.top) / r.height - 0.5) * -6
      const ry = ((e.clientX - r.left) / r.width - 0.5) * 6
      gsap.to(el, { rotateX: rx, rotateY: ry, transformPerspective: 1000, duration: 0.5 })
    }
    const leave = () => gsap.to(el, { rotateX: 0, rotateY: 0, duration: 0.7 })
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    return () => {
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
    }
  }, [])

  return (
    <figure
      ref={ref}
      className="est-card relative w-full shrink-0 overflow-hidden rounded-xl bg-brand/5 md:w-[72vw]"
    >
      <img
        src={item.img}
        alt={item.legenda}
        loading="lazy"
        className="aspect-[4/3] w-full object-cover md:aspect-[16/9] md:max-h-[68vh]"
      />
      <figcaption className="flex items-baseline justify-between gap-4 px-1 py-4">
        <span className="font-mono text-xs font-bold tracking-[0.25em] text-brand">
          {item.legenda}
        </span>
        <span className="hidden text-sm text-muted sm:block">{item.descricao}</span>
      </figcaption>
    </figure>
  )
}

export default function Estrutura() {
  const rootRef = useRef(null)
  const trackRef = useRef(null)
  const barRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      mm.add('(min-width: 769px) and (prefers-reduced-motion: no-preference)', () => {
        const track = trackRef.current
        const dist = () => track.scrollWidth - window.innerWidth
        gsap.to(track, {
          x: () => -dist(),
          ease: 'none',
          scrollTrigger: {
            trigger: rootRef.current,
            pin: true,
            scrub: 1,
            end: () => '+=' + dist(),
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (barRef.current) barRef.current.style.width = `${self.progress * 100}%`
            },
          },
        })
      })
    }, rootRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      id="estrutura"
      ref={rootRef}
      data-chapter="light"
      data-particles="0"
      className="relative overflow-hidden py-24 md:py-0"
    >
      <div className="md:flex md:h-screen md:flex-col md:justify-center">
        <div className="mx-auto w-full max-w-7xl px-5 md:px-8">
          <p className="font-mono text-xs tracking-[0.3em] text-muted">02 — ESTRUTURA</p>
          <h2 className="mt-4 font-display text-5xl uppercase leading-none text-brand md:text-7xl">
            Tour pelo espaço
          </h2>
        </div>

        <div
          ref={trackRef}
          className="mt-10 flex flex-col gap-10 px-5 md:mt-12 md:flex-row md:gap-8 md:px-[14vw]"
        >
          {ESTRUTURA.map((item) => (
            <Card key={item.legenda} item={item} />
          ))}
        </div>

        <div className="mx-auto mt-8 hidden h-[2px] w-full max-w-7xl bg-brand/10 md:block">
          <div ref={barRef} className="h-full bg-accent" style={{ width: '0%' }} />
        </div>
      </div>
    </section>
  )
}
