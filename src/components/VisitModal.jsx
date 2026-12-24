import { useEffect, useMemo, useRef, useState } from 'react'
import { CheckCircle2, Mail, MessageCircle, Send, X } from 'lucide-react'
import { contact, project, typologies } from '../data/project'
import { whatsappUrl } from '../lib/whatsapp'
import { useEscape } from '../lib/useEscape'

const EMPTY_FORM = {
  nombre: '',
  telefono: '',
  email: '',
  interes: '',
  fecha: '',
  mensaje: '',
}

export default function VisitModal({ onClose }) {
  const [form, setForm] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(null)
  const firstFieldRef = useRef(null)
  useEscape(true, onClose)

  const interestOptions = useMemo(
    () => [
      ...typologies.map((t) => `${t.name} · ${t.area}`),
      'Inversión / otra consulta',
    ],
    [],
  )

  useEffect(() => {
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    firstFieldRef.current?.focus()
    return () => {
      document.body.style.overflow = previous
    }
  }, [])

  const update = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = {}
    if (!form.nombre.trim()) nextErrors.nombre = 'Escribe tu nombre.'
    if (!form.telefono.trim()) nextErrors.telefono = 'Indica un teléfono o WhatsApp de contacto.'
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Revisa el formato del correo.'
    }
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    const interes = form.interes || interestOptions[0]
    const lines = [
      `Hola, soy ${form.nombre.trim()}. Quiero agendar una visita al showroom de ${project.name}.`,
      '',
      `• Interés: ${interes}`,
      `• Teléfono: ${form.telefono.trim()}`,
    ]
    if (form.email.trim()) lines.push(`• Correo: ${form.email.trim()}`)
    lines.push(`• Fecha preferida: ${form.fecha || 'a coordinar'}`)
    if (form.mensaje.trim()) lines.push(`• Mensaje: ${form.mensaje.trim()}`)
    lines.push('', 'Quedo atento(a) a la confirmación. ¡Gracias!')

    const url = whatsappUrl(lines.join('\n'))
    window.open(url, '_blank', 'noopener,noreferrer')
    setSent({ url, nombre: form.nombre.trim() })
  }

  return (
    <div className="overlay overlay--center" role="presentation" onMouseDown={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="visit-title"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <button type="button" className="icon-btn modal__close" onClick={onClose} aria-label="Cerrar formulario de visita">
          <X size={20} aria-hidden="true" />
        </button>

        {sent ? (
          <div className="visit-success">
            <span className="visit-success__icon"><CheckCircle2 size={34} aria-hidden="true" /></span>
            <p className="eyebrow">Solicitud preparada</p>
            <h2 id="visit-title" className="modal__title">¡Listo, {sent.nombre}!</h2>
            <p className="modal__lead">
              Abrimos WhatsApp con el resumen de tu visita. Solo tienes que pulsar <strong>enviar</strong> dentro del chat
              para que nuestro equipo te confirme el horario.
            </p>
            <div className="visit-success__actions">
              <a className="btn btn--primary" href={sent.url} target="_blank" rel="noopener noreferrer">
                <MessageCircle size={17} aria-hidden="true" />
                Abrir WhatsApp de nuevo
              </a>
              <button type="button" className="btn btn--ghost" onClick={onClose}>
                Volver al showroom
              </button>
            </div>
            <p className="visit-success__alt">
              ¿No se abrió WhatsApp? También puedes escribirnos a{' '}
              <a href={`mailto:${contact.email}`}>{contact.email}</a>.
            </p>
            {contact.demo && (
              <p className="demo-note">
                El número {contact.phoneLabel} es de demostración. Cámbialo por el real en <code>src/data/project.js</code>.
              </p>
            )}
          </div>
        ) : (
          <>
            <header className="modal__head">
              <p className="eyebrow">Visita presencial</p>
              <h2 id="visit-title" className="modal__title">Agenda tu visita</h2>
              <p className="modal__lead">
                Déjanos tus datos y te contactamos para coordinar un recorrido por el departamento modelo y las amenidades
                de {project.name}.
              </p>
            </header>

            <form className="visit-form" onSubmit={handleSubmit} noValidate>
              <div className="field">
                <label htmlFor="visit-nombre">Nombre y apellido *</label>
                <input
                  ref={firstFieldRef}
                  id="visit-nombre"
                  name="nombre"
                  type="text"
                  autoComplete="name"
                  placeholder="Ej. Ana Rojas"
                  value={form.nombre}
                  onChange={update}
                  aria-invalid={Boolean(errors.nombre)}
                  aria-describedby={errors.nombre ? 'err-nombre' : undefined}
                />
                {errors.nombre && <span className="field__error" id="err-nombre">{errors.nombre}</span>}
              </div>

              <div className="field">
                <label htmlFor="visit-telefono">Teléfono / WhatsApp *</label>
                <input
                  id="visit-telefono"
                  name="telefono"
                  type="tel"
                  autoComplete="tel"
                  placeholder="Ej. +591 700 12345"
                  value={form.telefono}
                  onChange={update}
                  aria-invalid={Boolean(errors.telefono)}
                  aria-describedby={errors.telefono ? 'err-telefono' : undefined}
                />
                {errors.telefono && <span className="field__error" id="err-telefono">{errors.telefono}</span>}
              </div>

              <div className="field">
                <label htmlFor="visit-email">Correo electrónico</label>
                <input
                  id="visit-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="tucorreo@ejemplo.com"
                  value={form.email}
                  onChange={update}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'err-email' : undefined}
                />
                {errors.email && <span className="field__error" id="err-email">{errors.email}</span>}
              </div>

              <div className="field">
                <label htmlFor="visit-interes">Me interesa</label>
                <select id="visit-interes" name="interes" value={form.interes || interestOptions[0]} onChange={update}>
                  {interestOptions.map((option) => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label htmlFor="visit-fecha">Fecha preferida</label>
                <input id="visit-fecha" name="fecha" type="date" value={form.fecha} onChange={update} />
              </div>

              <div className="field field--full">
                <label htmlFor="visit-mensaje">Mensaje (opcional)</label>
                <textarea
                  id="visit-mensaje"
                  name="mensaje"
                  rows="3"
                  placeholder="Cuéntanos si buscas vivienda, inversión o una oficina para tu empresa."
                  value={form.mensaje}
                  onChange={update}
                />
              </div>

              <div className="visit-form__foot">
                <p className="visit-form__note">
                  Al continuar se abrirá WhatsApp con tu solicitud lista para enviar. También puedes escribirnos a{' '}
                  <a href={`mailto:${contact.email}`}><Mail size={13} aria-hidden="true" /> {contact.email}</a>.
                </p>
                <button type="submit" className="btn btn--primary btn--lg">
                  <Send size={17} aria-hidden="true" />
                  Preparar mensaje
                </button>
              </div>

              {contact.demo && (
                <p className="demo-note">
                  Demostración: el WhatsApp y el correo son de ejemplo. Reemplázalos por los reales en{' '}
                  <code>src/data/project.js</code>.
                </p>
              )}
            </form>
          </>
        )}
      </div>
    </div>
  )
}
