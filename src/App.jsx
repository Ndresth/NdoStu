import BlurText from './components/reactbits/BlurText.jsx'
import ShinyText from './components/reactbits/ShinyText.jsx'
import GradientText from './components/reactbits/GradientText.jsx'
import SpotlightCard from './components/reactbits/SpotlightCard.jsx'
import StarBorder from './components/reactbits/StarBorder.jsx'
import RotatingText from './components/reactbits/RotatingText.jsx'
import Icon from './components/Icon.jsx'
import { PROJECTS, SERVICES, SOCIALS } from './data/content.js'
import { safeUrl, hostOf } from './lib/safeUrl.js'

// Todos los enlaces externos: nueva pestaña sin acceso a window.opener ni referrer
const ext = { target: '_blank', rel: 'noopener noreferrer nofollow' }
const instagram = SOCIALS[0]
const YEAR = new Date().getFullYear()

function Logo({ size = 'md' }) {
  return (
    <span className={`logo logo-${size}`} aria-label="Nodo">
      N<span className="logo-dot">.</span>
    </span>
  )
}

export default function App() {
  return (
    <>
      <a href="#main" className="skip">Saltar al contenido</a>

      <header className="nav">
        <a href="#inicio" className="nav-brand"><Logo size="sm" /></a>
        <nav aria-label="Principal">
          <a href="#trabajos">Trabajos</a>
          <a href="#servicios">Servicios</a>
          <a href="#contacto">Contacto</a>
        </nav>
      </header>

      <main id="main">
        <section id="inicio" className="hero">
          <div className="hero-grid" aria-hidden="true" />
          <Logo size="xl" />
          <ShinyText text="NODO DIGITAL STUDIO" speed={4} className="eyebrow" />
          <BlurText as="h1" text="Páginas web rápidas, seguras y hechas a tu medida." className="hero-title" />
          <p className="hero-sub">Diseño y desarrollo web para negocios que quieren verse profesionales en cualquier dispositivo.</p>
          <div className="hero-cta">
            <StarBorder as="a" href="#trabajos" color="#ffffff">Ver trabajos</StarBorder>
            <a className="btn-ghost" href={safeUrl(instagram.url)} {...ext}>Escríbenos</a>
          </div>
        </section>

        <section id="trabajos" className="section">
          <h2 className="section-title">
            <GradientText>Trabajos</GradientText>
          </h2>
          <p className="section-sub">Proyectos reales, publicados y funcionando.</p>

          <ul className="projects">
            {PROJECTS.map((p, i) => (
              <li key={p.url}>
                <SpotlightCard as="article" className="project" spotlightColor={`${p.accent}40`}>
                  <div className="project-top">
                    <span className="project-num">{String(i + 1).padStart(2, '0')}</span>
                    <span className="project-tag" style={{ color: p.accent, borderColor: `${p.accent}55` }}>{p.category}</span>
                  </div>
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                  <a className="project-link" href={safeUrl(p.url)} {...ext} aria-label={`Visitar ${p.title} (abre en nueva pestaña)`}>
                    {hostOf(p.url)} <Icon name="arrowUpRight" size={16} />
                  </a>
                  <span className="project-bar" style={{ background: p.accent }} aria-hidden="true" />
                </SpotlightCard>
              </li>
            ))}
          </ul>
        </section>

        <section id="servicios" className="section">
          <h2 className="section-title"><GradientText>Servicios</GradientText></h2>
          <ul className="services">
            {SERVICES.map((s) => (
              <li key={s.title} className="service">
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="contacto" className="section contact">
          <div className="contact-glow" aria-hidden="true" />
          <ShinyText text="¿TIENES UN NEGOCIO?" speed={3} className="eyebrow" />
          <h2 className="contact-title">
            Haz que tu negocio
            <br />
            <RotatingText texts={['venda más', 'se vea pro', 'llegue lejos', 'abra 24/7']} />
            <br />
            <GradientText colors={['#ffffff', '#7a7a7a', '#ffffff']}>en internet.</GradientText>
          </h2>
          <p className="contact-sub">
            Tus clientes te buscan en Google y en redes. Que encuentren una página que dé confianza y los lleve directo a tu WhatsApp.
          </p>
          <ul className="perks" aria-label="Incluye">
            <li><Icon name="zap" size={16} />Carga rápida</li>
            <li><Icon name="phone" size={16} />Perfecta en celular</li>
            <li><Icon name="lock" size={16} />Segura con HTTPS</li>
            <li><Icon name="chat" size={16} />Pedidos por WhatsApp</li>
          </ul>
          <p className="contact-cta">Escríbenos hoy y empieza tu página <Icon name="arrowDown" size={18} /></p>
          <ul className="socials">
            {SOCIALS.map((s) => (
              <li key={s.name}>
                <StarBorder as="a" href={safeUrl(s.url)} {...ext} speed="5s">
                  <span className="social-name">{s.name}</span>
                  <span className="social-handle">{s.handle}</span>
                </StarBorder>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="footer">
        <Logo size="sm" />
        <span>© {YEAR} Nodo Digital Studio</span>
      </footer>
    </>
  )
}
