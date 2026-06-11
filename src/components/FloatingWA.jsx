import { useEffect, useState } from 'react'
import { MessageCircle } from 'lucide-react'
import { WA_LINKS } from '../data'

// Botão flutuante discreto: aparece somente após o manifesto
export default function FloatingWA() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const manifesto = document.getElementById('manifesto')
      if (!manifesto) return
      setVisible(window.scrollY > manifesto.offsetTop + manifesto.offsetHeight * 0.6)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <a
      href={WA_LINKS.experimental}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className={`fixed bottom-6 right-6 z-[80] flex h-14 w-14 items-center justify-center rounded-full bg-accent text-brand shadow-lg transition-all duration-500 hover:scale-110 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-16 opacity-0'
      }`}
    >
      <MessageCircle size={24} aria-hidden="true" />
    </a>
  )
}
