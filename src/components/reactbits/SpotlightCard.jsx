// Basado en React Bits — SpotlightCard (sin re-render: usa variables CSS)
import { useRef } from 'react'
import './SpotlightCard.css'

export default function SpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(255, 255, 255, 0.18)',
  as: Tag = 'div',
  ...rest
}) {
  const ref = useRef(null)

  const handleMove = (e) => {
    const el = ref.current
    if (!el || e.pointerType !== 'mouse') return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--mouse-x', `${e.clientX - r.left}px`)
    el.style.setProperty('--mouse-y', `${e.clientY - r.top}px`)
    el.style.setProperty('--spotlight-color', spotlightColor)
  }

  return (
    <Tag ref={ref} onPointerMove={handleMove} className={`card-spotlight ${className}`} {...rest}>
      {children}
    </Tag>
  )
}
