import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import ShowroomScene from './scene/ShowroomScene'
import { zoneById, zones, tourOrder } from './data/project'
import Intro from './components/Intro'
import TopBar from './components/TopBar'
import ZoneInfo from './components/ZoneInfo'
import ZoneNav from './components/ZoneNav'
import InfoCard from './components/InfoCard'
import ProjectDrawer from './components/ProjectDrawer'
import VisitModal from './components/VisitModal'
import './App.css'

const TOUR_MS = 9000
const orderedZones = tourOrder.map((id) => zoneById[id]).filter(Boolean)
const DEFAULT_ZONE = 'exterior'

function defaultView(zone, wanted) {
  if (wanted && zone.views.some((v) => v.id === wanted)) return wanted
  const start = zone.views.find((v) => v.id === zone.startView)
  return (start || zone.views[0]).id
}

/** Lee zona/vista desde el hash de la URL (#zona/vista) para permitir enlaces directos. */
function readHash() {
  try {
    const raw = window.location.hash.replace(/^#\/?/, '')
    if (!raw) return null
    const [zid, vid] = raw.split('/')
    const zone = zoneById[zid]
    if (!zone) return null
    return { zoneId: zone.id, viewId: defaultView(zone, vid) }
  } catch {
    return null
  }
}

export default function App() {
  const initial = useMemo(() => readHash() || { zoneId: DEFAULT_ZONE, viewId: defaultView(zoneById[DEFAULT_ZONE]) }, [])

  const [entered, setEntered] = useState(false)
  const [leaving, setLeaving] = useState(false)
  const [ready, setReady] = useState(false)
  const [zoneId, setZoneId] = useState(initial.zoneId)
  const [viewId, setViewId] = useState(initial.viewId)
  const [mode, setMode] = useState('day')
  const [activeHotspotId, setActiveHotspotId] = useState(null)
  const [panel, setPanel] = useState(null)
  const [tour, setTour] = useState(false)
  const [nav, setNav] = useState({ seq: 0, snap: true })

  const exitTimer = useRef(null)
  const zone = zoneById[zoneId] || zones[0]
  const view = zone.views.find((v) => v.id === viewId) || zone.views[0]
  const activeHotspot = activeHotspotId ? zone.hotspots.find((h) => h.id === activeHotspotId) || null : null

  const goal = useMemo(
    () => ({
      position: view.position || zone.camera.position,
      target: view.target || zone.camera.target,
      fov: view.fov || zone.camera.fov,
    }),
    [zone, view],
  )

  const bump = useCallback((snap) => {
    setNav((n) => ({ seq: n.seq + 1, snap }))
  }, [])

  const goZone = useCallback(
    (id, opts = {}) => {
      const next = zoneById[id]
      if (!next) return
      setZoneId(next.id)
      setViewId(defaultView(next, opts.view))
      setActiveHotspotId(null)
      bump(true)
    },
    [bump],
  )

  // --- Sincroniza la URL con la zona y vista actuales -----------------------
  useEffect(() => {
    const next = `#${zoneId}/${viewId}`
    if (window.location.hash !== next) window.history.replaceState(null, '', next)
  }, [zoneId, viewId])

  useEffect(() => () => window.clearTimeout(exitTimer.current), [])

  // --- Tour automático: avanza de zona en zona ------------------------------
  useEffect(() => {
    if (!tour || !entered || panel) return undefined
    const timer = window.setTimeout(() => {
      const idx = tourOrder.indexOf(zoneId)
      const nextId = tourOrder[(idx + 1) % tourOrder.length]
      goZone(nextId)
    }, TOUR_MS)
    return () => window.clearTimeout(timer)
  }, [tour, entered, panel, zoneId, goZone])

  // --- Navegación con flechas del teclado -----------------------------------
  useEffect(() => {
    if (!entered || panel) return undefined
    const onKey = (event) => {
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
      const tag = (event.target?.tagName || '').toLowerCase()
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return
      const idx = tourOrder.indexOf(zoneId)
      const step = event.key === 'ArrowRight' ? 1 : -1
      goZone(tourOrder[(idx + step + tourOrder.length) % tourOrder.length])
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [entered, panel, zoneId, goZone])

  // --- Acciones de la interfaz ----------------------------------------------
  const enterShowroom = useCallback(
    (target) => {
      if (target?.zoneId) {
        const next = zoneById[target.zoneId]
        if (next) {
          setZoneId(next.id)
          setViewId(defaultView(next, target.view))
          setActiveHotspotId(null)
          bump(true)
        }
      }
      setLeaving(true)
      window.clearTimeout(exitTimer.current)
      exitTimer.current = window.setTimeout(() => {
        setEntered(true)
        setLeaving(false)
      }, 680)
    },
    [bump],
  )

  const handleSelectZone = (id) => {
    if (id === zoneId) {
      setViewId(zone.startView && zone.views.some((v) => v.id === zone.startView) ? zone.startView : zone.views[0].id)
      setActiveHotspotId(null)
      setTour(false)
      bump(false)
      return
    }
    goZone(id)
  }

  const handleSelectView = (id) => {
    if (!zone.views.some((v) => v.id === id)) return
    setViewId(id)
    setActiveHotspotId((prev) => {
      if (!prev) return null
      const hs = zone.hotspots.find((h) => h.id === prev)
      return hs && hs.view === id ? prev : null
    })
    setTour(false)
    bump(false)
  }

  const handleSelectHotspot = (hs) => {
    if (hs.zone && hs.zone !== zoneId) {
      goZone(hs.zone, { view: hs.view })
      return
    }
    setActiveHotspotId(hs.id)
    setTour(false)
    if (hs.view && hs.view !== viewId && zone.views.some((v) => v.id === hs.view)) {
      setViewId(hs.view)
      bump(false)
    }
  }

  const toggleMode = () => setMode((m) => (m === 'day' ? 'night' : 'day'))

  return (
    <div className={`app${entered ? ' is-entered' : ''}`}>
      <ShowroomScene
        zone={zone}
        goal={goal}
        navSeq={nav.seq}
        snap={nav.snap}
        mode={mode}
        interactive={entered && !panel}
        activeHotspot={activeHotspotId}
        onHotspotSelect={handleSelectHotspot}
        onReady={() => setReady(true)}
      />

      {entered && (
        <div className="hud">
          <TopBar
            mode={mode}
            onToggleMode={toggleMode}
            onOpenFicha={() => setPanel('ficha')}
            onOpenVisit={() => setPanel('visit')}
          />
          <ZoneInfo zone={zone} />
          <InfoCard hotspot={activeHotspot} onClose={() => setActiveHotspotId(null)} />
          <ZoneNav
            zones={orderedZones}
            zone={zone}
            viewId={view.id}
            onSelectZone={handleSelectZone}
            onSelectView={handleSelectView}
            tour={tour}
            onToggleTour={() => setTour((t) => !t)}
            tourMs={TOUR_MS}
          />
        </div>
      )}

      {!entered && (
        <Intro
          leaving={leaving}
          ready={ready}
          onEnter={() => enterShowroom()}
          onPickZone={(id) => enterShowroom({ zoneId: id })}
        />
      )}

      {entered && panel === 'ficha' && (
        <ProjectDrawer
          onClose={() => setPanel(null)}
          onGoZone={(id) => {
            setPanel(null)
            goZone(id)
          }}
          onOpenVisit={() => setPanel('visit')}
        />
      )}

      {panel === 'visit' && <VisitModal onClose={() => setPanel(null)} />}
    </div>
  )
}
