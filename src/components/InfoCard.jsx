import { MapPin, X } from 'lucide-react'

export default function InfoCard({ hotspot, onClose }) {
  if (!hotspot) return null
  return (
    <article className="infocard" key={hotspot.id} role="status" aria-live="polite">
      <button type="button" className="infocard__close" onClick={onClose} aria-label="Cerrar información del punto de interés">
        <X size={16} aria-hidden="true" />
      </button>
      <p className="infocard__eyebrow">
        <MapPin size={13} aria-hidden="true" />
        {hotspot.label}
      </p>
      <h3 className="infocard__title">{hotspot.title}</h3>
      <p className="infocard__text">{hotspot.text}</p>
    </article>
  )
}
