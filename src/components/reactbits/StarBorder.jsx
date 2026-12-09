// Basado en React Bits — StarBorder (solo CSS)
import './StarBorder.css'

export default function StarBorder({
  as: Component = 'button',
  className = '',
  color = 'white',
  speed = '6s',
  children,
  ...rest
}) {
  const glow = { background: `radial-gradient(circle, ${color}, transparent 10%)`, animationDuration: speed }
  return (
    <Component className={`star-border-container ${className}`} {...rest}>
      <div className="border-gradient-bottom" style={glow} aria-hidden="true" />
      <div className="border-gradient-top" style={glow} aria-hidden="true" />
      <div className="inner-content">{children}</div>
    </Component>
  )
}
