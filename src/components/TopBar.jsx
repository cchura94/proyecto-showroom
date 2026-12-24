import { Building2, Calendar, Moon, Sun } from 'lucide-react'
import Brand from './Brand'

export default function TopBar({ mode = 'day', onToggleMode, onOpenFicha, onOpenVisit }) {
  const night = mode === 'night'
  return (
    <header className="topbar">
      <Brand compact />
      <div className="topbar__actions">
        <button
          type="button"
          className="chip-btn"
          onClick={onToggleMode}
          aria-pressed={night}
          aria-label={night ? 'Cambiar a modo día' : 'Cambiar a modo noche'}
          title={night ? 'Cambiar a modo día' : 'Cambiar a modo noche'}
        >
          {night ? <Moon size={16} aria-hidden="true" /> : <Sun size={16} aria-hidden="true" />}
          <span className="chip-btn__label">{night ? 'Noche' : 'Día'}</span>
        </button>
        <button type="button" className="chip-btn" onClick={onOpenFicha} aria-label="Ver ficha del proyecto">
          <Building2 size={16} aria-hidden="true" />
          <span className="chip-btn__label">Ficha del proyecto</span>
        </button>
        <button type="button" className="btn btn--primary btn--sm" onClick={onOpenVisit}>
          <Calendar size={16} aria-hidden="true" />
          <span className="hide-sm">Agendar visita</span>
          <span className="show-sm">Visitar</span>
        </button>
      </div>
    </header>
  )
}
