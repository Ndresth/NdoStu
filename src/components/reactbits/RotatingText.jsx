// Basado en React Bits — RotatingText (sin motion/react: intervalo + animación CSS)
import { useEffect, useState } from 'react'
import './RotatingText.css'

export default function RotatingText({ texts = [], interval = 2200, className = '' }) {
  const [i, setI] = useState(0)

  useEffect(() => {
    if (texts.length < 2) return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setI((n) => (n + 1) % texts.length), interval)
    return () => clearInterval(id)
  }, [texts.length, interval])

  return (
    <span className={`rotating-text ${className}`}>
      <span className="sr-only">{texts.join(', ')}</span>
      <span key={i} className="rotating-word" aria-hidden="true">{texts[i]}</span>
    </span>
  )
}
