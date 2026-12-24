import { useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { RoundedBox, Html } from '@react-three/drei'
import { useThree } from '@react-three/fiber'
import { artTexture, screenTexture, signTexture, windowTexture } from './textures'

// ---------------------------------------------------------------------------
//  Primitivas
// ---------------------------------------------------------------------------

function matProps({ color, rough = 0.75, metal = 0, emissive, emissiveIntensity = 1, opacity = 1, transparent, side, map, emissiveMap }) {
  const m = { color, roughness: rough, metalness: metal }
  if (emissive) {
    m.emissive = emissive
    m.emissiveIntensity = emissiveIntensity
  }
  if (emissiveMap) m.emissiveMap = emissiveMap
  if (map) m.map = map
  if (transparent || opacity < 1) {
    m.transparent = true
    m.opacity = opacity
  }
  if (side) m.side = side
  return m
}

export function Box({
  size = [1, 1, 1],
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  color = '#ffffff',
  rough = 0.8,
  metal = 0,
  emissive,
  emissiveIntensity = 1,
  opacity = 1,
  transparent = false,
  cast = true,
  receive = true,
  ...rest
}) {
  return (
    <mesh position={position} rotation={rotation} castShadow={cast} receiveShadow={receive} {...rest}>
      <boxGeometry args={size} />
      <meshStandardMaterial {...matProps({ color, rough, metal, emissive, emissiveIntensity, opacity, transparent })} />
    </mesh>
  )
}

export function RBox({
  size = [1, 1, 1],
  radius = 0.08,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  color = '#ffffff',
  rough = 0.85,
  metal = 0,
  emissive,
  emissiveIntensity = 1,
  opacity = 1,
  transparent = false,
  cast = true,
  receive = true,
  ...rest
}) {
  const r = Math.min(radius, Math.min(...size) / 2 - 0.001)
  return (
    <RoundedBox
      args={size}
      radius={Math.max(r, 0.002)}
      smoothness={2}
      position={position}
      rotation={rotation}
      castShadow={cast}
      receiveShadow={receive}
      {...rest}
    >
      <meshStandardMaterial {...matProps({ color, rough, metal, emissive, emissiveIntensity, opacity, transparent })} />
    </RoundedBox>
  )
}

export function Cyl({
  args = [0.5, 0.5, 1, 24],
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  color = '#ffffff',
  rough = 0.7,
  metal = 0,
  emissive,
  emissiveIntensity = 1,
  opacity = 1,
  transparent = false,
  cast = true,
  receive = true,
  ...rest
}) {
  return (
    <mesh position={position} rotation={rotation} castShadow={cast} receiveShadow={receive} {...rest}>
      <cylinderGeometry args={args} />
      <meshStandardMaterial {...matProps({ color, rough, metal, emissive, emissiveIntensity, opacity, transparent })} />
    </mesh>
  )
}

export function Sph({
  radius = 0.5,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = [1, 1, 1],
  color = '#ffffff',
  rough = 0.85,
  metal = 0,
  emissive,
  emissiveIntensity = 1,
  opacity = 1,
  flat = false,
  cast = true,
  receive = true,
  detail = 1,
  ...rest
}) {
  return (
    <mesh position={position} rotation={rotation} scale={scale} castShadow={cast} receiveShadow={receive} {...rest}>
      <icosahedronGeometry args={[radius, detail]} />
      <meshStandardMaterial
        flatShading={flat}
        {...matProps({ color, rough, metal, emissive, emissiveIntensity, opacity })}
      />
    </mesh>
  )
}

export function Cone({
  args = [0.5, 1, 24],
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  color = '#ffffff',
  rough = 0.8,
  metal = 0,
  emissive,
  emissiveIntensity = 1,
  opacity = 1,
  cast = true,
  receive = true,
  ...rest
}) {
  return (
    <mesh position={position} rotation={rotation} castShadow={cast} receiveShadow={receive} {...rest}>
      <coneGeometry args={args} />
      <meshStandardMaterial {...matProps({ color, rough, metal, emissive, emissiveIntensity, opacity })} />
    </mesh>
  )
}

export function Torus({
  args = [0.5, 0.05, 12, 32],
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  color = '#d8b26a',
  rough = 0.3,
  metal = 0.9,
  emissive,
  emissiveIntensity = 1,
  cast = true,
  ...rest
}) {
  return (
    <mesh position={position} rotation={rotation} castShadow={cast} {...rest}>
      <torusGeometry args={args} />
      <meshStandardMaterial {...matProps({ color, rough, metal, emissive, emissiveIntensity })} />
    </mesh>
  )
}

/** Plano horizontal (piso) o vertical según rotation */
export function Plane({
  size = [1, 1],
  position = [0, 0, 0],
  rotation = [-Math.PI / 2, 0, 0],
  color = '#ffffff',
  rough = 0.85,
  metal = 0,
  emissive,
  emissiveIntensity = 1,
  opacity = 1,
  receive = true,
  cast = false,
  ...rest
}) {
  return (
    <mesh position={position} rotation={rotation} receiveShadow={receive} castShadow={cast} {...rest}>
      <planeGeometry args={size} />
      <meshStandardMaterial {...matProps({ color, rough, metal, emissive, emissiveIntensity, opacity })} />
    </mesh>
  )
}

/** Panel de vidrio */
export function Glass({
  size = [1, 2, 0.04],
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  color = '#bfe6e0',
  opacity = 0.22,
  rough = 0.05,
  cast = false,
  ...rest
}) {
  return (
    <mesh position={position} rotation={rotation} castShadow={cast} renderOrder={2} {...rest}>
      <boxGeometry args={size} />
      <meshPhysicalMaterial
        color={color}
        transparent
        opacity={opacity}
        roughness={rough}
        metalness={0}
        clearcoat={1}
        clearcoatRoughness={0.05}
        depthWrite={false}
      />
    </mesh>
  )
}

// ---------------------------------------------------------------------------
//  Luces
// ---------------------------------------------------------------------------

export function DirLight({
  position = [10, 12, 8],
  color = '#fff1dd',
  intensity = 2,
  target = [0, 0, 0],
  shadow = true,
  size = 14,
  near = 0.5,
  far = 80,
  mapSize = 2048,
  bias = -0.0005,
  ...rest
}) {
  const ref = useRef()
  const scene = useThree((s) => s.scene)
  const tx = target[0]
  const ty = target[1]
  const tz = target[2]
  useEffect(() => {
    const light = ref.current
    if (!light) return
    light.target.position.set(tx, ty, tz)
    scene.add(light.target)
    light.target.updateMatrixWorld()
    return () => {
      scene.remove(light.target)
    }
  }, [scene, tx, ty, tz])
  return (
    <directionalLight
      ref={ref}
      position={position}
      color={color}
      intensity={intensity}
      castShadow={shadow}
      shadow-mapSize={[mapSize, mapSize]}
      shadow-camera-left={-size}
      shadow-camera-right={size}
      shadow-camera-top={size}
      shadow-camera-bottom={-size}
      shadow-camera-near={near}
      shadow-camera-far={far}
      shadow-bias={bias}
      shadow-normalBias={0.04}
      {...rest}
    />
  )
}

export function PointLight({ position = [0, 2, 0], color = '#ffd9a8', intensity = 8, distance = 10, decay = 2, cast = false }) {
  return <pointLight position={position} color={color} intensity={intensity} distance={distance} decay={decay} castShadow={cast} />
}

// ---------------------------------------------------------------------------
//  Cielo, ciudad de fondo y ventanas
// ---------------------------------------------------------------------------

const SKY_VERT = /* glsl */ `
  varying vec3 vWorldPosition;
  void main() {
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPosition = worldPosition.xyz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`
const SKY_FRAG = /* glsl */ `
  uniform vec3 topColor;
  uniform vec3 bottomColor;
  uniform vec3 horizonColor;
  uniform float exponent;
  varying vec3 vWorldPosition;
  void main() {
    float h = normalize(vWorldPosition).y;
    vec3 low = mix(bottomColor, horizonColor, smoothstep(-0.15, 0.06, h));
    vec3 col = mix(low, topColor, pow(max(h, 0.0), exponent));
    gl_FragColor = vec4(col, 1.0);
  }
`

export function SkyDome({ top = '#78b4e6', horizon = '#dfeef5', bottom = '#c8d6d2', radius = 520, exponent = 0.62 }) {
  const material = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        topColor: { value: new THREE.Color(top) },
        horizonColor: { value: new THREE.Color(horizon) },
        bottomColor: { value: new THREE.Color(bottom) },
        exponent: { value: exponent },
      },
      vertexShader: SKY_VERT,
      fragmentShader: SKY_FRAG,
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      toneMapped: false,
    })
  }, [top, horizon, bottom, exponent])
  useEffect(() => () => material.dispose(), [material])
  return (
    <mesh scale={radius} renderOrder={-10} frustumCulled={false}>
      <sphereGeometry args={[1, 32, 24]} />
      <primitive object={material} attach="material" />
    </mesh>
  )
}

/** Cajas repetidas en un solo draw call (losas, barandas, aletas, etc.) */
export function InstancedBoxes({ items, color = '#ffffff', rough = 0.8, metal = 0, emissive, emissiveIntensity = 1, opacity = 1, cast = true, receive = true }) {
  const ref = useRef()
  useLayoutEffect(() => {
    const mesh = ref.current
    if (!mesh) return
    const dummy = new THREE.Object3D()
    items.forEach((it, i) => {
      dummy.position.set(...(it.position || [0, 0, 0]))
      dummy.rotation.set(...(it.rotation || [0, 0, 0]))
      dummy.scale.set(...(it.size || [1, 1, 1]))
      dummy.updateMatrix()
      mesh.setMatrixAt(i, dummy.matrix)
    })
    mesh.instanceMatrix.needsUpdate = true
    mesh.computeBoundingSphere()
  }, [items])
  if (!items.length) return null
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, items.length]} castShadow={cast} receiveShadow={receive} frustumCulled={false}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial {...matProps({ color, rough, metal, emissive, emissiveIntensity, opacity })} />
    </instancedMesh>
  )
}

function seeded(seed) {
  let s = seed % 2147483647
  if (s <= 0) s += 2147483646
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

/**
 * Skyline lejano: edificios con ventanas + plano de terreno/ciudad.
 * Se coloca en coordenadas locales mirando hacia -Z (usar rotation para orientarlo).
 */
export function CityBackdrop({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  mode = 'day',
  seed = 3,
  count = 26,
  spread = 150,
  zNear = 25,
  zFar = 90,
  baseY = -14,
  topMin = -6,
  topMax = 14,
  ground = '#8fa3a6',
  buildingColor = '#6e8791',
  lit = 0.42,
}) {
  const items = useMemo(() => {
    const rnd = seeded(seed)
    const arr = []
    for (let i = 0; i < count; i++) {
      const top = topMin + rnd() * (topMax - topMin)
      const w = 5 + rnd() * 10
      const d = 5 + rnd() * 9
      const x = (rnd() - 0.5) * spread
      const z = -(zNear + rnd() * (zFar - zNear))
      const floors = Math.max(3, Math.round((top - baseY) / 3.2))
      arr.push({ x, z, w, d, baseY, top, floors, cols: Math.max(2, Math.round(w / 2.4)), seed: 11 + i * 7 })
    }
    return arr.sort((a, b) => b.z - a.z)
  }, [seed, count, spread, zNear, zFar, baseY, topMin, topMax])

  const night = mode === 'night'

  return (
    <group position={position} rotation={rotation}>
      <Plane size={[spread * 3, zFar * 2 + 160]} position={[0, baseY, -(zFar * 0.5)]} color={ground} rough={0.95} receive={false} />
      {items.map((b, i) => {
        const tex = windowTexture({
          cols: b.cols,
          rows: Math.min(b.floors, 26),
          seed: b.seed,
          litRatio: lit,
          frame: '#1c2a30',
          glass: ['#42606b', '#557b86', '#36525d', '#6b97a0'],
        })
        const h = b.top - b.baseY
        return (
          <mesh key={i} position={[b.x, b.baseY + h / 2, b.z]} receiveShadow={false}>
            <boxGeometry args={[b.w, h, b.d]} />
            <meshStandardMaterial
              color={buildingColor}
              map={tex}
              emissiveMap={tex}
              emissive={night ? '#ffd9a8' : '#000000'}
              emissiveIntensity={night ? 1.15 : 0}
              roughness={0.55}
              metalness={0.25}
            />
          </mesh>
        )
      })}
    </group>
  )
}

// ---------------------------------------------------------------------------
//  Carteles, cuadros y pantallas
// ---------------------------------------------------------------------------

export function Sign({
  text,
  sub = null,
  position = [0, 2, 0],
  rotation = [0, 0, 0],
  height = 0.5,
  color = '#f4efe4',
  subColor = '#2fbf8f',
  weight = 700,
  spacing = 10,
  fontSize = 140,
  font,
  bg = null,
  padX = 20,
  padY = 18,
  opacity = 1,
}) {
  const { texture, aspect } = useMemo(
    () => signTexture({ text, sub, color, subColor, weight, spacing, fontSize, font, bg, padX, padY }),
    [text, sub, color, subColor, weight, spacing, fontSize, font, bg, padX, padY],
  )
  return (
    <mesh position={position} rotation={rotation} renderOrder={3}>
      <planeGeometry args={[height * aspect, height]} />
      <meshBasicMaterial map={texture} transparent opacity={opacity} toneMapped={false} depthWrite={false} side={THREE.DoubleSide} />
    </mesh>
  )
}

export function ArtFrame({ position = [0, 2, 0], rotation = [0, 0, 0], size = [0.8, 1.0], seed = 1, palette, frameColor = '#1c1a17' }) {
  const tex = useMemo(() => artTexture(palette ? { seed, palette } : { seed }), [seed, palette])
  const [w, h] = size
  return (
    <group position={position} rotation={rotation}>
      <Box size={[w + 0.08, h + 0.08, 0.04]} position={[0, 0, 0]} color={frameColor} rough={0.5} cast={false} />
      <mesh position={[0, 0, 0.022]}>
        <planeGeometry args={[w, h]} />
        <meshStandardMaterial map={tex} roughness={0.85} />
      </mesh>
    </group>
  )
}

export function TV({ position = [0, 1.6, 0], rotation = [0, 0, 0], width = 1.7, variant = 0, frameColor = '#0c0d0d' }) {
  const tex = useMemo(() => screenTexture(variant), [variant])
  const h = (width * 9) / 16
  return (
    <group position={position} rotation={rotation}>
      <RBox size={[width + 0.07, h + 0.07, 0.06]} radius={0.03} color={frameColor} rough={0.35} metal={0.4} />
      <mesh position={[0, 0, 0.033]}>
        <planeGeometry args={[width, h]} />
        <meshBasicMaterial map={tex} toneMapped={false} />
      </mesh>
    </group>
  )
}

// ---------------------------------------------------------------------------
//  Plantas
// ---------------------------------------------------------------------------

const GREENS = ['#2e6a45', '#3c8454', '#4f9a63', '#255840', '#6aa86b', '#35805a']

function RoundFoliage() {
  const blobs = [
    { p: [0, 1.72, 0], r: 0.4, c: 1 },
    { p: [0.3, 1.45, 0.14], r: 0.32, c: 0 },
    { p: [-0.32, 1.42, -0.08], r: 0.33, c: 2 },
    { p: [0.06, 1.32, -0.3], r: 0.28, c: 3 },
    { p: [-0.08, 1.38, 0.3], r: 0.27, c: 4 },
    { p: [0.22, 1.86, -0.15], r: 0.24, c: 5 },
  ]
  return (
    <>
      {blobs.map((b, i) => (
        <Sph key={i} radius={b.r} position={b.p} color={GREENS[b.c]} rough={0.9} flat detail={1} />
      ))}
    </>
  )
}

function SnakeLeaves() {
  const leaves = [
    { x: 0, z: 0, h: 1.0, tilt: 0.04, c: 1 },
    { x: 0.07, z: 0.04, h: 0.82, tilt: -0.18, c: 2 },
    { x: -0.07, z: 0.03, h: 0.88, tilt: 0.2, c: 0 },
    { x: 0.03, z: -0.07, h: 0.78, tilt: 0.16, c: 3 },
    { x: -0.04, z: -0.06, h: 0.72, tilt: -0.22, c: 4 },
    { x: 0.09, z: -0.03, h: 0.6, tilt: -0.3, c: 5 },
    { x: -0.09, z: 0.07, h: 0.55, tilt: 0.34, c: 1 },
  ]
  return (
    <>
      {leaves.map((l, i) => (
        <Box
          key={i}
          size={[0.075, l.h, 0.028]}
          position={[l.x, 0.5 + l.h / 2, l.z]}
          rotation={[l.tilt > 0 ? 0 : 0, i * 0.9, l.tilt]}
          color={GREENS[l.c]}
          rough={0.8}
        />
      ))}
    </>
  )
}

function PalmCrown() {
  const fronds = Array.from({ length: 9 }, (_, i) => i)
  return (
    <group>
      {fronds.map((i) => {
        const ang = (i / fronds.length) * Math.PI * 2
        const droop = 0.35 + (i % 3) * 0.14
        return (
          <group key={i} rotation={[0, ang, 0]}>
            <Sph
              radius={0.5}
              position={[0.7, 0.06 - droop * 0.35, 0]}
              rotation={[0, 0, -droop]}
              scale={[1.75, 0.1, 0.4]}
              color={GREENS[(i % 3) + 1]}
              rough={0.85}
              detail={1}
            />
            <Sph
              radius={0.4}
              position={[0.5, 0.28 - droop * 0.2, 0.05]}
              rotation={[0, 0.25, -droop * 0.45]}
              scale={[1.5, 0.1, 0.3]}
              color={GREENS[(i % 2) + 3]}
              rough={0.85}
              detail={1}
            />
          </group>
        )
      })}
      <Cyl args={[0.1, 0.14, 0.28, 10]} position={[0, 0.02, 0]} color="#6f8f4d" rough={0.9} />
    </group>
  )
}

export function Plant({ position = [0, 0, 0], variant = 'round', scale = 1, rotation = 0, pot = '#e3dccf' }) {
  return (
    <group position={position} rotation={[0, rotation, 0]} scale={scale}>
      {variant === 'round' && (
        <>
          <Cyl args={[0.27, 0.2, 0.52, 20]} position={[0, 0.26, 0]} color={pot} rough={0.6} />
          <Cyl args={[0.245, 0.245, 0.03, 20]} position={[0, 0.52, 0]} color="#3a2e24" rough={1} />
          <Cyl args={[0.035, 0.055, 0.95, 8]} position={[0, 1.0, 0]} color="#6b5039" rough={0.9} />
          <RoundFoliage />
        </>
      )}
      {variant === 'snake' && (
        <>
          <RBox size={[0.5, 0.5, 0.5]} radius={0.06} position={[0, 0.25, 0]} color={pot} rough={0.65} />
          <Box size={[0.44, 0.02, 0.44]} position={[0, 0.5, 0]} color="#3a2e24" rough={1} cast={false} />
          <SnakeLeaves />
        </>
      )}
      {variant === 'bush' && (
        <>
          <RBox size={[0.62, 0.46, 0.62]} radius={0.05} position={[0, 0.23, 0]} color={pot} rough={0.7} />
          <Box size={[0.54, 0.02, 0.54]} position={[0, 0.46, 0]} color="#3a2e24" cast={false} />
          <Sph radius={0.34} position={[0, 0.82, 0]} color={GREENS[1]} flat detail={1} />
          <Sph radius={0.28} position={[0.22, 0.72, 0.12]} color={GREENS[2]} flat detail={1} />
          <Sph radius={0.26} position={[-0.2, 0.7, -0.1]} color={GREENS[0]} flat detail={1} />
          <Sph radius={0.22} position={[0.02, 0.68, -0.24]} color={GREENS[3]} flat detail={1} />
        </>
      )}
      {variant === 'palm' && (
        <>
          <Cyl args={[0.44, 0.36, 0.62, 22]} position={[0, 0.31, 0]} color={pot} rough={0.6} />
          <Cyl args={[0.4, 0.4, 0.04, 22]} position={[0, 0.62, 0]} color="#3a2e24" rough={1} />
          <Cyl args={[0.085, 0.15, 2.5, 10]} position={[0, 1.85, 0]} color="#8b6a48" rough={0.95} />
          <group position={[0, 3.08, 0]}>
            <PalmCrown />
          </group>
        </>
      )}
    </group>
  )
}

/** Maceta decorativa con planta baja (para interiores) */
export function Planter({ position = [0, 0, 0], scale = 1, rotation = 0 }) {
  return <Plant position={position} scale={scale} rotation={rotation} variant="round" pot="#ece6db" />
}

export function Rug({ position = [0, 0.01, 0], size = [3, 2], color = '#d9d2c4', rotation = 0, accent = null }) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <Box size={[size[0], 0.02, size[1]]} color={color} rough={1} cast={false} />
      {accent && <Box size={[size[0] - 0.24, 0.024, size[1] - 0.24]} color={accent} rough={1} cast={false} />}
    </group>
  )
}

// ---------------------------------------------------------------------------
//  Hotspots interactivos (HTML sobre WebGL)
// ---------------------------------------------------------------------------

export function Hotspots({ items, activeId, onSelect }) {
  return (
    <group>
      {items.map((h) => (
        <Html key={h.id} position={h.position} center zIndexRange={[40, 10]} pointerEvents="none" style={{ pointerEvents: 'none' }}>
          <button
            type="button"
            className={`hotspot${activeId === h.id ? ' is-active' : ''}`}
            style={{ pointerEvents: 'auto' }}
            onClick={(e) => {
              e.stopPropagation()
              onSelect(h)
            }}
            aria-label={h.label}
          >
            <span className="hotspot__pulse" />
            <span className="hotspot__dot" />
            <span className="hotspot__label">{h.label}</span>
          </button>
        </Html>
      ))}
    </group>
  )
}

/** Etiqueta flotante sin interacción (opcional) */
export function Tag({ position, children }) {
  return (
    <Html position={position} center pointerEvents="none" zIndexRange={[20, 5]}>
      <span className="scene-tag">{children}</span>
    </Html>
  )
}
