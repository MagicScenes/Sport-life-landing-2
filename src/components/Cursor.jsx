import { useEffect, useRef, useState } from 'react'

// Cursor customizado: ponto de 8px + anel com lerp.
// O anel escala e ganha rótulo mono sobre alvos [data-cursor].
export default function Cursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const [label, setLabel] = useState('')
  const [active, setActive] = useState(false)

  useEffect(() => {
    if (!matchMedia('(pointer: fine)').matches) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    document.body.classList.add('custom-cursor')

    const pos = { x: -100, y: -100 }
    const ring = { x: -100, y: -100 }
    let raf

    const move = (e) => {
      pos.x = e.clientX
      pos.y = e.clientY
      const target = e.target.closest('[data-cursor]')
      setLabel(target ? target.dataset.cursor : '')
      setActive(!!target)
    }

    const tick = () => {
      ring.x += (pos.x - ring.x) * 0.12
      ring.y += (pos.y - ring.y) * 0.12
      if (dotRef.current)
        dotRef.current.style.transform = `translate(${pos.x}px, ${pos.y}px)`
      if (ringRef.current)
        ringRef.current.style.transform = `translate(${ring.x}px, ${ring.y}px)`
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    window.addEventListener('pointermove', move)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', move)
      document.body.classList.remove('custom-cursor')
    }
  }, [])

  if (typeof window !== 'undefined' && !matchMedia('(pointer: fine)').matches)
    return null

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="fixed left-0 top-0 z-[100] h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent pointer-events-none"
        style={{ marginLeft: -4, marginTop: -4 }}
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className="fixed left-0 top-0 z-[100] flex items-center justify-center rounded-full border border-accent pointer-events-none transition-[width,height] duration-300"
        style={{
          width: active ? 72 : 32,
          height: active ? 72 : 32,
          marginLeft: active ? -36 : -16,
          marginTop: active ? -36 : -16,
          backgroundColor: active ? 'rgba(155, 225, 43, 0.9)' : 'transparent',
        }}
      >
        {label && (
          <span className="font-mono text-[10px] font-bold tracking-widest text-brand">
            {label}
          </span>
        )}
      </div>
    </>
  )
}
