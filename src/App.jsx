import { useEffect, useRef, useState, useCallback, lazy, Suspense } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

import Preloader from './components/Preloader'
import Cursor from './components/Cursor'
import Navbar from './components/Navbar'
import FloatingWA from './components/FloatingWA'
import { particleState } from './three/state'

const Particles = lazy(() => import('./three/Particles'))

import Hero from './sections/Hero'
import Manifesto from './sections/Manifesto'
import Modalidades from './sections/Modalidades'
import Estrutura from './sections/Estrutura'
import Avaliacao from './sections/Avaliacao'
import Equipe from './sections/Equipe'
import Planos from './sections/Planos'
import Depoimentos from './sections/Depoimentos'
import Horarios from './sections/Horarios'
import CTAFinal from './sections/CTAFinal'
import Footer from './sections/Footer'

gsap.registerPlugin(ScrollTrigger)

const SURFACE = '#f7f8f5'
const GRAFITE = '#16181d'

export default function App() {
  const [loaded, setLoaded] = useState(false)
  const mainRef = useRef(null)
  const onPreloadDone = useCallback(() => setLoaded(true), [])

  // Lenis + ScrollTrigger
  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const lenis = new Lenis({ duration: 1.1, smoothWheel: true })
    lenis.on('scroll', (e) => {
      ScrollTrigger.update()
      // turbulência do enxame responde à velocidade do scroll
      particleState.turb = Math.min(1, Math.abs(e.velocity) / 60)
    })
    const raf = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    // âncoras internas roladas pelo Lenis
    const onAnchor = (e) => {
      const a = e.target.closest('a[href^="#"]')
      if (!a) return
      const el = document.querySelector(a.getAttribute('href'))
      if (!el) return
      e.preventDefault()
      lenis.scrollTo(el, { offset: -64 })
    }
    document.addEventListener('click', onAnchor)

    return () => {
      document.removeEventListener('click', onAnchor)
      gsap.ticker.remove(raf)
      lenis.destroy()
    }
  }, [])

  // Coreografia global: fundo claro/escuro + estados das partículas
  useEffect(() => {
    if (!loaded) return
    // sinaliza às partículas que o hero está visível (dispara intro anilha→logo)
    particleState.heroReady = true
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches

    const ctx = gsap.context(() => {
      // Transição de capítulo: o fundo do body interpola entre surface e
      // grafite (o body fica ATRÁS do canvas fixo; main é transparente)
      document.querySelectorAll('[data-chapter="dark"]').forEach((sec) => {
        gsap.fromTo(
          document.body,
          { backgroundColor: SURFACE },
          {
            backgroundColor: GRAFITE,
            immediateRender: false,
            scrollTrigger: { trigger: sec, start: 'top 70%', end: 'top 20%', scrub: true },
          }
        )
        gsap.fromTo(
          document.body,
          { backgroundColor: GRAFITE },
          {
            backgroundColor: SURFACE,
            immediateRender: false,
            scrollTrigger: { trigger: sec, start: 'bottom 80%', end: 'bottom 30%', scrub: true },
          }
        )
      })

      if (reduced) {
        particleState.opacity = 0
        return
      }

      // Opacidade do canvas por seção (some nos capítulos claros)
      document.querySelectorAll('[data-particles]').forEach((sec) => {
        const alvo = parseFloat(sec.dataset.particles)
        ScrollTrigger.create({
          trigger: sec,
          start: 'top 55%',
          end: 'bottom 45%',
          onToggle: (self) => {
            if (self.isActive) {
              gsap.to(particleState, { opacity: alvo, duration: 0.9, overwrite: 'auto' })
            }
          },
        })
      })

      // Morf das partículas: anilha → onda → enxame → coração
      const morf = (trigger, de, para, start, end) => {
        gsap.fromTo(
          particleState,
          { progress: de },
          {
            progress: para,
            immediateRender: false,
            ease: 'none',
            scrollTrigger: { trigger, start, end, scrub: 0.6 },
          }
        )
      }
      morf('#modalidades', 0, 1, 'top bottom', 'top 30%')
      morf('#avaliacao', 1, 2, 'top bottom', 'center center')
      morf('#cta-final', 2, 3, 'top bottom', 'center 60%')
    }, mainRef)

    // refresh após fontes e imagens
    document.fonts.ready.then(() => ScrollTrigger.refresh())
    const t = setTimeout(() => ScrollTrigger.refresh(), 1200)

    return () => {
      clearTimeout(t)
      ctx.revert()
    }
  }, [loaded])

  return (
    <>
      <Preloader onDone={onPreloadDone} />
      <Cursor />
      <div className="noise-overlay" aria-hidden="true" />
      <Suspense fallback={null}>
        <Particles />
      </Suspense>
      <Navbar />
      <FloatingWA />

      <main ref={mainRef} className="relative">
        <Hero loaded={loaded} />
        <Manifesto />
        <Modalidades />
        <Estrutura />
        <Avaliacao />
        <Equipe />
        <Planos />
        <Depoimentos />
        <Horarios />
        <CTAFinal />
      </main>
      <Footer />
    </>
  )
}
