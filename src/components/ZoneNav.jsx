import { Pause, Play } from 'lucide-react'
import { ZoneIcon } from './Icons'

export default function ZoneNav({
  zones,
  zone,
  viewId,
  onSelectZone,
  onSelectView,
  tour = false,
  onToggleTour,
  tourMs = 9000,
}) {
  return (
    <div className="dock">
      <div className="viewbar">
        <div className="viewbar__scroll" role="group" aria-label="Puntos de vista de la zona">
          {zone.views.map((v) => {
            const active = v.id === viewId
            return (
              <button
                key={v.id}
                type="button"
                className={`pill${active ? ' is-active' : ''}`}
                onClick={() => onSelectView(v.id)}
                aria-pressed={active}
              >
                <span className="pill__dot" aria-hidden="true" />
                {v.label}
              </button>
            )
          })}
        </div>
        <button
          type="button"
          className={`tour-btn${tour ? ' is-on' : ''}`}
          onClick={onToggleTour}
          aria-pressed={tour}
          aria-label={tour ? 'Pausar tour automático' : 'Iniciar tour automático por todos los espacios'}
        >
          {tour ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
          <span>{tour ? 'Pausar tour' : 'Tour automático'}</span>
          {tour && <span className="tour-btn__bar" key={zone.id} style={{ animationDuration: `${tourMs}ms` }} />}
        </button>
      </div>

      <nav className="zonebar" aria-label="Espacios del showroom">
        {zones.map((z) => {
          const active = z.id === zone.id
          return (
            <button
              key={z.id}
              type="button"
              className={`zonebtn${active ? ' is-active' : ''}`}
              onClick={() => onSelectZone(z.id)}
              aria-current={active ? 'true' : undefined}
              title={z.name}
            >
              <span className="zonebtn__icon"><ZoneIcon name={z.icon} size={19} /></span>
              <span className="zonebtn__name">{z.name}</span>
            </button>
          )
        })}
      </nav>
    </div>
  )
}
