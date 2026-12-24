import { ArrowRight, MapPin, MousePointer2, Move3d, SunMoon, ZoomIn } from 'lucide-react'
import { useProgress } from '@react-three/drei'
import { project, tourOrder, zoneById } from '../data/project'
import Brand from './Brand'
import { ZoneIcon } from './Icons'

export default function Intro({ leaving = false, ready = false, onEnter, onPickZone }) {
  const { progress, total, active } = useProgress()
  const ordered = tourOrder.map((id) => zoneById[id]).filter(Boolean)
  const pct = ready ? 100 : total > 0 ? Math.min(95, Math.round(progress)) : active ? 40 : 15
  const words = project.name.split(' ')
  const first = words[0]
  const rest = words.slice(1).join(' ')

  return (
    <div
      className={`intro${leaving ? ' is-leaving' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label={`Bienvenida al showroom virtual de ${project.name}`}
    >
      <div className="intro__glow intro__glow--a" aria-hidden="true" />
      <div className="intro__glow intro__glow--b" aria-hidden="true" />
      <div className="intro__inner">
        <header className="intro__top">
          <Brand />
          <span className="intro__place">
            <MapPin size={14} aria-hidden="true" />
            {project.location} · {project.city}
          </span>
        </header>

        <div className="intro__grid">
          <section className="intro__hero">
            <p className="eyebrow">{project.eyebrow}</p>
            <h1 className="intro__title">
              {first} {rest && <em>{rest}</em>}
            </h1>
            <p className="intro__claim">{project.claim}</p>
            <p className="intro__text">{project.intro}</p>

            <ul className="intro__stats" aria-label="Datos del proyecto">
              {project.stats.slice(0, 4).map((s) => (
                <li key={s.label}>
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                </li>
              ))}
            </ul>

            <div className="intro__cta-row">
              <button type="button" className="btn btn--primary btn--lg" onClick={() => onEnter()}>
                <span>Ingresar al showroom</span>
                <ArrowRight size={18} aria-hidden="true" />
              </button>
              <div className="intro__loader" aria-live="polite">
                <div className={`intro__bar${ready ? ' is-ready' : ''}`}>
                  <span style={{ width: `${pct}%` }} />
                </div>
                <span className="intro__loader-label">
                  {ready ? 'Escena 3D lista' : 'Generando escena 3D…'} · {pct}%
                </span>
              </div>
            </div>

            <ul className="intro__hints" aria-label="Cómo recorrer el showroom">
              <li><Move3d size={15} aria-hidden="true" /> Arrastra para girar</li>
              <li><ZoomIn size={15} aria-hidden="true" /> Rueda o pinza para acercarte</li>
              <li><MousePointer2 size={15} aria-hidden="true" /> Toca los puntos verdes</li>
              <li><SunMoon size={15} aria-hidden="true" /> Cambia entre día y noche</li>
            </ul>
          </section>

          <aside className="intro__panel" aria-label="Espacios del showroom">
            <div className="intro__panel-head">
              <span className="eyebrow">Recorrido</span>
              <h2>Ocho espacios para explorar</h2>
              <p>Entra directo a cualquiera o empieza por la maqueta del edificio.</p>
            </div>
            <ul className="intro__zones">
              {ordered.map((z, i) => (
                <li key={z.id}>
                  <button type="button" className="intro-zone" onClick={() => onPickZone(z.id)}>
                    <span className="intro-zone__num">{String(i + 1).padStart(2, '0')}</span>
                    <span className="intro-zone__icon"><ZoneIcon name={z.icon} size={18} /></span>
                    <span className="intro-zone__body">
                      <strong>{z.name}</strong>
                      <small>{z.tag}</small>
                    </span>
                    <ArrowRight size={16} className="intro-zone__arrow" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
            <p className="intro__note">
              Experiencia 3D generada en tu navegador, sin descargas. Se disfruta mejor en computadora y también funciona en móvil.
            </p>
          </aside>
        </div>
      </div>
    </div>
  )
}
