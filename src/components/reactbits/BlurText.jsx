// Basado en React Bits — BlurText (sin motion/react: IntersectionObserver + CSS)
import { useEffect, useRef, useState } from 'react'
import './BlurText.css'

export default function BlurText({ text = '', delay = 120, className = '', as: Tag = 'p' }) {
  const ref = useRef(null)
  const [inView, setInView] = useState(() => typeof window !== 'undefined' && !('IntersectionObserver' in window))
  const words = text.split(' ')

  useEffect(() => {
    const el = ref.current
    if (!el || inView) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          io.disconnect()
        }
      },
      { threshold: 0.1 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [inView])

  return (
    <Tag ref={ref} className={`blur-text ${inView ? 'in' : ''} ${className}`} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} aria-hidden="true" style={{ transitionDelay: `${i * delay}ms` }}>
          {w}
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  )
}
