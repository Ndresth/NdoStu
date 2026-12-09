// Basado en React Bits — GradientText (solo CSS)
import './GradientText.css'

export default function GradientText({
  children,
  className = '',
  colors = ['#ffffff', '#8a8a8a', '#ffffff'],
  animationSpeed = 8,
}) {
  const style = {
    backgroundImage: `linear-gradient(to right, ${colors.join(', ')})`,
    animationDuration: `${animationSpeed}s`,
  }
  return (
    <span className={`gradient-text ${className}`} style={style}>
      {children}
    </span>
  )
}
