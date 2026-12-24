import { useEffect, useRef } from 'react'
import { ArrowUpRight, Bath, BedDouble, Building2, Calendar, Check, Clock, Mail, MapPin, MessageCircle, Phone, X } from 'lucide-react'
import { amenities, contact, project, typologies, zoneById } from '../data/project'
import { whatsappUrl } from '../lib/whatsapp'
import { useEscape } from '../lib/useEscape'
import { AmenityIcon } from './Icons'

export default function ProjectDrawer({ onClose, onGoZone, onOpenVisit }) {
  const closeRef = useRef(null)
  useEscape(true, onClose)

  useEffect(() => {
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = previous
    }
  }, [])

  const wa = whatsappUrl(
    `Hola, me gustaría recibir más información sobre ${project.name} (${project.location}, ${project.city}).`,
  )

  return (
    <div className="overlay" role="presentation" onMouseDown={onClose}>
      <aside
        className="drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="ficha-title"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <header className="drawer__head">
          <div>
            <p className="eyebrow">Ficha del proyecto</p>
            <h2 id="ficha-title" className="drawer__title">{project.name}</h2>
            <p className="drawer__place">
              <MapPin size={14} aria-hidden="true" /> {project.location} · {project.city}
            </p>
          </div>
          <button ref={closeRef} type="button" className="icon-btn" onClick={onClose} aria-label="Cerrar ficha del proyecto">
            <X size={20} aria-hidden="true" />
          </button>
        </header>

        <div className="drawer__body">
          <p className="drawer__lead">{project.intro}</p>

          <section aria-label="Cifras del proyecto">
            <ul className="drawer__stats">
              {project.stats.map((s) => (
                <li key={s.label}>
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="drawer__section">
            <h3 className="drawer__h3">El proyecto</h3>
            <dl className="drawer__facts">
              {project.facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="drawer__section">
            <div className="drawer__section-head">
              <h3 className="drawer__h3">Tipologías</h3>
              <span className="drawer__hint">Áreas de referencia comercial</span>
            </div>
            <div className="typo-list">
              {typologies.map((t) => {
                const zone = t.zone ? zoneById[t.zone] : null
                return (
                  <article key={t.id} className={`typo${t.featured ? ' typo--featured' : ''}`}>
                    <header className="typo__head">
                      <div>
                        <h4 className="typo__name">{t.name}</h4>
                        <p className="typo__meta">
                          <span><BedDouble size={14} aria-hidden="true" /> {t.beds}</span>
                          <span><Bath size={14} aria-hidden="true" /> {t.baths}</span>
                        </p>
                      </div>
                      <div className="typo__area">
                        <strong>{t.area}</strong>
                        {t.featured && <span className="badge">Destacada</span>}
                      </div>
                    </header>
                    <ul className="typo__features">
                      {t.features.map((f) => (
                        <li key={f}><Check size={14} aria-hidden="true" /> {f}</li>
                      ))}
                    </ul>
                    {zone && (
                      <button type="button" className="link-btn" onClick={() => onGoZone(zone.id)}>
                        Ver en 3D · {zone.name} <ArrowUpRight size={15} aria-hidden="true" />
                      </button>
                    )}
                  </article>
                )
              })}
            </div>
          </section>

          <section className="drawer__section">
            <h3 className="drawer__h3">Amenidades y servicios</h3>
            <ul className="amenity-grid">
              {amenities.map((a) => (
                <li key={a.name} className="amenity">
                  <span className="amenity__icon"><AmenityIcon name={a.icon} size={18} /></span>
                  <div>
                    <strong>{a.name}</strong>
                    <p>{a.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section className="drawer__section">
            <h3 className="drawer__h3">Contacto comercial</h3>
            <ul className="contact-list">
              <li>
                <span className="contact-list__icon"><Phone size={15} aria-hidden="true" /></span>
                <a href={`tel:+${String(contact.whatsapp).replace(/\D/g, '')}`}>{contact.phoneLabel}</a>
              </li>
              <li>
                <span className="contact-list__icon"><Mail size={15} aria-hidden="true" /></span>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </li>
              <li>
                <span className="contact-list__icon"><Clock size={15} aria-hidden="true" /></span>
                <span>{contact.hours}</span>
              </li>
              <li>
                <span className="contact-list__icon"><Building2 size={15} aria-hidden="true" /></span>
                <span>{contact.address}</span>
              </li>
            </ul>
            {contact.demo && (
              <p className="demo-note">
                Datos de contacto de demostración. Reemplázalos por los reales en <code>src/data/project.js</code>.
              </p>
            )}
          </section>
        </div>

        <footer className="drawer__foot">
          <button type="button" className="btn btn--primary" onClick={onOpenVisit}>
            <Calendar size={17} aria-hidden="true" />
            Agendar una visita
          </button>
          <a className="btn btn--ghost" href={wa} target="_blank" rel="noopener noreferrer">
            <MessageCircle size={17} aria-hidden="true" />
            WhatsApp
          </a>
        </footer>
      </aside>
    </div>
  )
}
