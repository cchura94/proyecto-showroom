import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls, Stars } from '@react-three/drei'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { SkyDome, Hotspots } from '../three/kit'
import Exterior from './zones/Exterior'
import Lobby from './zones/Lobby'
import Apartment from './zones/Apartment'
import Pool from './zones/Pool'
import Gym from './zones/Gym'
import Coworking from './zones/Coworking'
import Penthouse from './zones/Penthouse'
import Offices from './zones/Offices'

const ZONES = {
  exterior: Exterior,
  lobby: Lobby,
  apartamento: Apartment,
  piscina: Pool,
  gimnasio: Gym,
  coworking: Coworking,
  penthouse: Penthouse,
  oficinas: Offices,
}

const PALETTES = {
  outdoor: {
    day: { top: '#5fa6e4', horizon: '#e4f0f4', bottom: '#c6d8d3', exponent: 0.6 },
    night: { top: '#030918', horizon: '#132849', bottom: '#091322', exponent: 0.55 },
  },
  interior: {
    day: { top: '#b9d8ec', horizon: '#eef3f2', bottom: '#d7d2c8', exponent: 0.7 },
    night: { top: '#050b1c', horizon: '#16294a', bottom: '#0b1526', exponent: 0.6 },
  },
  sunset: { top: '#3f6cb0', horizon: '#f7c48b', bottom: '#d9a57c', exponent: 0.66 },
}

function getPalette(zone, mode) {
  if (zone.id === 'penthouse' && mode === 'day') return PALETTES.sunset
  return PALETTES[zone.theme === 'outdoor' ? 'outdoor' : 'interior'][mode === 'night' ? 'night' : 'day']
}

/** Entorno de estudio (reflejos suaves) generado con PMREM, sin archivos externos */
function StudioEnvironment({ intensity }) {
  const gl = useThree((s) => s.gl)
  const scene = useThree((s) => s.scene)
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl)
    const env = new RoomEnvironment()
    const rt = pmrem.fromScene(env, 0.04)
    scene.environment = rt.texture
    return () => {
      scene.environment = null
      rt.dispose()
      pmrem.dispose()
      if (typeof env.dispose === 'function') env.dispose()
    }
  }, [gl, scene])
  useEffect(() => {
    scene.environmentIntensity = intensity
  }, [scene, intensity])
  return null
}

/** Cielo, fondo y niebla según zona y modo día/noche */
function Atmosphere({ palette, fogDensity }) {
  const scene = useThree((s) => s.scene)
  useEffect(() => {
    scene.background = new THREE.Color(palette.bottom)
    scene.fog = fogDensity > 0 ? new THREE.FogExp2(palette.horizon, fogDensity) : null
    return () => {
      scene.fog = null
    }
  }, [scene, palette, fogDensity])
  return null
}

/**
 * Controla la cámara: hace "snap" al cambiar de zona y un vuelo suave al cambiar
 * de punto de vista dentro de la misma zona.
 */
function CameraRig({ zone, goal, navSeq, snap, interactive }) {
  const camera = useThree((s) => s.camera)
  const controls = useThree((s) => s.controls)
  const anim = useRef(null)
  const interactiveRef = useRef(interactive)

  // Habilita / deshabilita la órbita (p. ej. mientras hay un panel abierto)
  useEffect(() => {
    interactiveRef.current = interactive
    if (controls && !anim.current) controls.enabled = interactive
  }, [controls, interactive])

  // Límites de órbita por zona
  useEffect(() => {
    if (!controls) return
    const o = zone.orbit || {}
    controls.minDistance = o.minDistance ?? 2
    controls.maxDistance = o.maxDistance ?? 220
    controls.maxPolarAngle = o.maxPolarAngle ?? 1.52
    controls.minPolarAngle = 0.08
    controls.enablePan = zone.theme === 'outdoor'
    controls.panSpeed = 0.65
    controls.rotateSpeed = 0.55
    controls.zoomSpeed = 0.8
    controls.enableDamping = true
    controls.dampingFactor = 0.08
  }, [controls, zone])

  // Movimiento de cámara ante cada navegación
  useEffect(() => {
    if (!controls) return
    const [px, py, pz] = goal.position
    const [tx, ty, tz] = goal.target
    if (snap) {
      anim.current = null
      camera.position.set(px, py, pz)
      controls.target.set(tx, ty, tz)
      camera.fov = goal.fov
      camera.updateProjectionMatrix()
      camera.lookAt(controls.target)
      controls.enabled = interactiveRef.current
      controls.update()
    } else {
      anim.current = {
        t: 0,
        dur: 1.15,
        fromP: camera.position.clone(),
        toP: new THREE.Vector3(px, py, pz),
        fromT: controls.target.clone(),
        toT: new THREE.Vector3(tx, ty, tz),
        fromF: camera.fov,
        toF: goal.fov,
      }
      controls.enabled = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [navSeq, controls])

  useFrame((_, delta) => {
    const a = anim.current
    if (!a || !controls) return
    a.t = Math.min(1, a.t + Math.min(delta, 0.05) / a.dur)
    const e = a.t < 0.5 ? 4 * a.t * a.t * a.t : 1 - Math.pow(-2 * a.t + 2, 3) / 2
    camera.position.lerpVectors(a.fromP, a.toP, e)
    controls.target.lerpVectors(a.fromT, a.toT, e)
    camera.fov = THREE.MathUtils.lerp(a.fromF, a.toF, e)
    camera.updateProjectionMatrix()
    camera.lookAt(controls.target)
    if (a.t >= 1) {
      controls.enabled = interactiveRef.current
      anim.current = null
    }
  })

  return null
}

function SceneContent({ zone, goal, navSeq, snap, mode, interactive, activeHotspot, onHotspotSelect }) {
  const Zone = ZONES[zone.id] || Exterior
  const night = mode === 'night'
  const palette = useMemo(() => getPalette(zone, mode), [zone, mode])
  const outdoor = zone.theme === 'outdoor'
  const envIntensity = outdoor ? (night ? 0.16 : 0.28) : 0.4
  const fogDensity = outdoor ? (night ? 0.0009 : 0.00055) : 0

  return (
    <>
      <StudioEnvironment intensity={envIntensity} />
      <Atmosphere palette={palette} fogDensity={fogDensity} />
      <SkyDome top={palette.top} horizon={palette.horizon} bottom={palette.bottom} exponent={palette.exponent} radius={560} />
      {night && <Stars radius={400} depth={100} count={2400} factor={5.5} saturation={0} fade speed={0.35} />}

      <Suspense fallback={null}>
        <group key={zone.id}>
          <Zone mode={mode} />
        </group>
      </Suspense>

      {interactive && <Hotspots items={zone.hotspots} activeId={activeHotspot} onSelect={onHotspotSelect} />}
      <CameraRig zone={zone} goal={goal} navSeq={navSeq} snap={snap} interactive={interactive} />
      <OrbitControls makeDefault enableDamping dampingFactor={0.08} />
    </>
  )
}

export default function ShowroomScene({
  zone,
  goal,
  navSeq = 0,
  snap = true,
  mode = 'day',
  interactive = true,
  activeHotspot = null,
  onHotspotSelect,
  onReady,
}) {
  // La cámara inicial solo se lee una vez, al montar el Canvas.
  const [initial] = useState(() => ({
    fov: goal.fov,
    position: [...goal.position],
  }))
  return (
    <div className="scene-canvas">
      <Canvas
        shadows
        dpr={[1, 1.75]}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
        camera={{
          fov: initial.fov,
          near: 0.08,
          far: 1600,
          position: initial.position,
        }}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping
          gl.toneMappingExposure = 1.0
          onReady?.()
        }}
      >
        <SceneContent
          zone={zone}
          goal={goal}
          navSeq={navSeq}
          snap={snap}
          mode={mode}
          interactive={interactive}
          activeHotspot={activeHotspot}
          onHotspotSelect={onHotspotSelect}
        />
      </Canvas>
    </div>
  )
}
