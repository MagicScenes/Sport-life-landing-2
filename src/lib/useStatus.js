import { useEffect, useState } from 'react'
import { GRADE_FUNCIONAMENTO } from '../data'

// Calcula "aberto agora" contra o fuso de Brasília (America/Sao_Paulo)
function calcular() {
  const agora = new Date(
    new Date().toLocaleString('en-US', { timeZone: 'America/Sao_Paulo' })
  )
  const dia = agora.getDay()
  const hora = agora.getHours() + agora.getMinutes() / 60
  const grade = GRADE_FUNCIONAMENTO[dia]

  if (grade && hora >= grade[0] && hora < grade[1]) {
    return { aberto: true, label: 'ABERTO AGORA' }
  }

  // Próxima abertura
  for (let i = 0; i < 7; i++) {
    const d = (dia + i) % 7
    const g = GRADE_FUNCIONAMENTO[d]
    if (!g) continue
    if (i === 0 && hora >= g[0]) continue
    const horaAbre = `${String(g[0]).padStart(2, '0')}H`
    if (i === 0) return { aberto: false, label: `ABRE ÀS ${horaAbre}` }
    const nomes = ['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB']
    if (i === 1) return { aberto: false, label: `ABRE AMANHÃ ÀS ${horaAbre}` }
    return { aberto: false, label: `ABRE ${nomes[d]} ÀS ${horaAbre}` }
  }
  return { aberto: false, label: 'FECHADO' }
}

export default function useStatus() {
  const [status, setStatus] = useState(calcular)
  useEffect(() => {
    const id = setInterval(() => setStatus(calcular()), 60_000)
    return () => clearInterval(id)
  }, [])
  return status
}
