import { useMemo } from 'react'
import { Box, RBox, Cyl, Sph, Plane, Glass, Sign, InstancedBoxes, DirLight, Plant } from '../../three/kit'
import { windowTexture } from '../../three/textures'
import { Lounger, Daybed } from '../../three/furniture'

const BASE = 10.2

// ---------------------------------------------------------------------------
//  Utilidades locales
// ---------------------------------------------------------------------------

function TowerCore({ position, size, front, side, back, night, roofColor = '#cfcac0' }) {
  const mats = useMemo(() => {
    const make = (cols, rows, seed) =>
      windowTexture({
        cols,
        rows,
        seed,
        litRatio: 0.27,
        frame: '#1c2a2c',
        glass: ['#39616d', '#4b7f8a', '#2c4c58', '#5f98a1', '#75aeb4'],
      })
    return {
      front: make(front[0], front[1], front[2]),
      side: make(side[0], side[1], side[2]),
      back: make(back[0], back[1], back[2]),
    }
  }, [front, side, back])

  const mat = (tex, color = '#ffffff') => (
    <meshStandardMaterial
      color={color}
      map={tex}
      emissiveMap={tex}
      emissive={night ? '#ffd8a4' : '#000000'}
      emissiveIntensity={night ? 1.15 : 0}
      roughness={0.32}
      metalness={0.45}
    />
  )

  return (
    <mesh position={position} castShadow receiveShadow>
      <boxGeometry args={size} />
      {mat(mats.side)}
      {mat(mats.side)}
      <meshStandardMaterial attach="material-2" color={roofColor} roughness={0.9} />
      <meshStandardMaterial attach="material-3" color={roofColor} roughness={0.9} />
      {mat(mats.front)}
      {mat(mats.back)}
    </mesh>
  )
}

function Tree({ position, scale = 1, tone = 0 }) {
  const palettes = [
    ['#2f6b45', '#3c8454', '#4f9a63'],
    ['#2a5f40', '#3f8a5a', '#5fa56a'],
    ['#356f47', '#4a9160', '#6aab72'],
  ]
  const p = palettes[tone % palettes.length]
  return (
    <group position={position} scale={scale}>
      <Cyl args={[0.13, 0.2, 2.6, 8]} position={[0, 1.3, 0]} color="#6e533c" rough={0.95} />
      <Sph radius={1.35} position={[0.1, 3.5, 0]} color={p[1]} flat detail={1} />
      <Sph radius={1.0} position={[-0.8, 3.0, 0.4]} color={p[0]} flat detail={1} />
      <Sph radius={0.95} position={[0.85, 3.1, -0.35]} color={p[2]} flat detail={1} />
      <Sph radius={0.85} position={[0.1, 4.2, 0.2]} color={p[2]} flat detail={1} />
    </group>
  )
}

function Car({ position, color = '#e9e7e2', rotation = 0, dark = false }) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <RBox size={[4.2, 0.8, 1.8]} radius={0.25} position={[0, 0.72, 0]} color={color} rough={0.35} metal={0.5} />
      <RBox size={[2.3, 0.68, 1.6]} radius={0.25} position={[-0.15, 1.3, 0]} color={dark ? '#1a1e22' : '#2a3438'} rough={0.2} metal={0.6} />
      {[-1.3, 1.3].map((x) =>
        [-0.92, 0.92].map((z) => (
          <Cyl key={`${x}${z}`} args={[0.36, 0.36, 0.24, 18]} position={[x, 0.38, z]} rotation={[Math.PI / 2, 0, 0]} color="#16181a" rough={0.8} />
        )),
      )}
      <Box size={[0.06, 0.16, 1.4]} position={[2.08, 0.82, 0]} color="#fff1cf" emissive="#ffe2ad" emissiveIntensity={1.4} cast={false} />
    </group>
  )
}

// ---------------------------------------------------------------------------
//  Zona exterior
// ---------------------------------------------------------------------------

export default function Exterior({ mode = 'day' }) {
  const night = mode === 'night'

  // Constantes de las torres
  const res = { x: -18, z: -1, w: 19, d: 16, floors: 34, fh: 3.2 }
  const resH = res.floors * res.fh
  const resTop = BASE + resH
  const off = { x: 12, z: -2, w: 16, d: 14, floors: 30, fh: 3.3 }
  const offH = off.floors * off.fh
  const offTop = BASE + offH

  // --- Mallas instanciadas -------------------------------------------------
  const resBalconies = useMemo(() => {
    const slabs = []
    const rails = []
    const sideSlabs = []
    const sideRails = []
    for (let f = 0; f < res.floors; f++) {
      const y = BASE + f * res.fh
      for (const bx of [res.x - 5.2, res.x + 5.2]) {
        slabs.push({ position: [bx, y + 0.1, 7.75], size: [4.2, 0.16, 1.5] })
        rails.push({ position: [bx, y + 0.65, 8.44], size: [4.05, 1.0, 0.05] })
        rails.push({ position: [bx - 2.04, y + 0.65, 7.74], size: [0.05, 1.0, 1.4] })
        rails.push({ position: [bx + 2.04, y + 0.65, 7.74], size: [0.05, 1.0, 1.4] })
      }
      if (f % 2 === 0) {
        for (const bz of [-5.0, 3.0]) {
          sideSlabs.push({ position: [-28.2, y + 0.1, bz], size: [1.4, 0.16, 3.6] })
          sideRails.push({ position: [-28.86, y + 0.65, bz], size: [0.05, 1.0, 3.5] })
          sideRails.push({ position: [-28.18, y + 0.65, bz - 1.76], size: [1.34, 1.0, 0.05] })
          sideRails.push({ position: [-28.18, y + 0.65, bz + 1.76], size: [1.34, 1.0, 0.05] })
        }
      }
    }
    return { slabs, rails, sideSlabs, sideRails }
  }, [res.floors, res.fh, res.x])

  const resFins = useMemo(
    () => [
      { position: [-27.35, BASE + resH / 2, 7.15], size: [0.65, resH + 0.6, 0.65] },
      { position: [-8.65, BASE + resH / 2, 7.15], size: [0.65, resH + 0.6, 0.65] },
      { position: [-27.35, BASE + resH / 2, -9.15], size: [0.65, resH + 0.6, 0.65] },
      { position: [-8.65, BASE + resH / 2, -9.15], size: [0.65, resH + 0.6, 0.65] },
    ],
    [resH],
  )

  const resGreenFins = useMemo(
    () =>
      [-24.8, -21.4, -14.6, -11.2].map((x) => ({
        position: [x, BASE + resH / 2, 7.1],
        size: [0.24, resH, 0.34],
      })),
    [resH],
  )

  const offSlabs = useMemo(
    () =>
      Array.from({ length: off.floors + 1 }, (_, f) => ({
        position: [off.x, BASE + f * off.fh, off.z],
        size: [off.w + 0.5, 0.16, off.d + 0.5],
      })),
    [off.floors, off.fh, off.x, off.z, off.w, off.d],
  )

  const offFins = useMemo(() => {
    const arr = []
    for (const x of [4.25, 7.3, 10.4, 13.5, 16.6, 19.75]) {
      arr.push({ position: [x, BASE + offH / 2, 5.2], size: [0.34, offH + 0.3, 0.4] })
    }
    for (const z of [-8.7, -5.4, -2.1, 1.2, 4.3]) {
      arr.push({ position: [20.2, BASE + offH / 2, z], size: [0.4, offH + 0.3, 0.34] })
    }
    return arr
  }, [offH])

  const podiumColumns = useMemo(
    () => [-29.2, -21.8, -14.4, -7.0, 2.8, 10.2, 17.6, 23.2].map((x) => ({ position: [x, 2.6, 13.75], size: [0.85, 5.2, 0.85] })),
    [],
  )

  const podiumFins = useMemo(() => {
    const arr = []
    for (let x = -28.5; x <= 5.5; x += 2.45) arr.push({ position: [x, 7.6, 14.2], size: [0.13, 4.0, 0.32] })
    return arr
  }, [])

  const canopyLights = useMemo(() => [0, 1, 2, 3, 4].map((i) => ({ position: [-5.9 + i * 2.2, 5.27, 16.6], size: [1.3, 0.03, 0.14] })), [])

  const doorMullions = useMemo(() => [-5.2, -3.7, -2.2, -0.7, 0.8, 2.3].map((x) => ({ position: [x, 1.85, 13.68], size: [0.07, 3.5, 0.08] })), [])

  const roadDashes = useMemo(() => {
    const arr = []
    for (let x = -96; x <= 96; x += 7) arr.push({ position: [x, 0.065, 30], size: [3.0, 0.012, 0.18] })
    return arr
  }, [])

  const courtyardLights = useMemo(() => {
    const arr = []
    for (let x = -26; x <= 22; x += 6.5) arr.push({ position: [x, 0.08, 20.6], size: [0.22, 0.16, 0.22] })
    return arr
  }, [])

  // Árboles de la plaza
  const trees = [
    [-36, 0, 20, 1.1, 0], [-40, 0, 8, 1.3, 1], [-36, 0, -4, 1.0, 2], [-34, 0, -14, 1.2, 0],
    [28, 0, 21, 1.15, 1], [34, 0, 10, 1.25, 2], [31, 0, -3, 1.0, 0], [30, 0, -14, 1.2, 1],
    [-26, 0, 22.5, 0.95, 2], [-12, 0, 22.5, 1.0, 0], [16, 0, 22.5, 0.95, 1], [24, 0, 22.5, 1.0, 2],
    [-52, 0, 34, 1.2, 0], [48, 0, 35, 1.25, 1], [-70, 0, 30, 1.1, 2], [66, 0, 32, 1.1, 0],
    [44, 0, 6, 1.0, 2], [-50, 0, 4, 1.1, 1],
  ]

  // Bloques cercanos
  const neighbors = useMemo(
    () => [
      { p: [-64, 0, 22], s: [18, 23, 16], seed: 41 },
      { p: [54, 0, 25], s: [20, 28, 17], seed: 42 },
      { p: [-72, 0, -16], s: [16, 15, 20], seed: 43 },
      { p: [60, 0, -22], s: [18, 19, 16], seed: 44 },
      { p: [-26, 0, -54], s: [26, 33, 18], seed: 45 },
      { p: [26, 0, -56], s: [22, 25, 18], seed: 46 },
      { p: [-88, 0, 54], s: [20, 13, 16], seed: 47 },
      { p: [78, 0, 58], s: [22, 17, 16], seed: 48 },
      { p: [-60, 0, -46], s: [22, 21, 18], seed: 49 },
      { p: [62, 0, -52], s: [24, 24, 18], seed: 50 },
    ],
    [],
  )

  const waterEmissive = night ? 1.0 : 0.12

  return (
    <group>
      {/* ------------------------------ Iluminación ------------------------- */}
      {night ? (
        <>
          <hemisphereLight args={['#2a4270', '#0a0f18', 0.75]} />
          <ambientLight intensity={0.14} />
          <DirLight position={[-80, 120, 70]} target={[0, 40, 0]} color="#a8c0ff" intensity={0.75} size={120} far={480} mapSize={2048} />
        </>
      ) : (
        <>
          <hemisphereLight args={['#d7ebff', '#8d927e', 1.0]} />
          <ambientLight intensity={0.18} />
          <DirLight position={[95, 135, 75]} target={[0, 35, 0]} color="#fff1d6" intensity={2.7} size={115} far={460} mapSize={2048} />
        </>
      )}

      {/* ------------------------------ Terreno ----------------------------- */}
      <Plane size={[700, 700]} position={[0, -0.04, 0]} color={night ? '#1a2a26' : '#8f9d86'} rough={1} />
      {/* plaza */}
      <Box size={[92, 0.08, 60]} position={[-3, 0.0, 4]} color={night ? '#6b6f68' : '#d3ccbc'} rough={0.9} cast={false} />
      {/* veredas y calzada */}
      <Box size={[320, 0.06, 5]} position={[0, 0.03, 22.6]} color={night ? '#7d8079' : '#e0dbcf'} rough={0.9} cast={false} />
      <Box size={[320, 0.05, 11]} position={[0, 0.02, 30.5]} color={night ? '#20262b' : '#4b5157'} rough={0.95} cast={false} />
      <InstancedBoxes items={roadDashes} color={night ? '#8e94a0' : '#efe9d8'} rough={0.8} cast={false} />
      {/* franjas ajardinadas */}
      <Box size={[10, 0.1, 3.4]} position={[-24, 0.04, 20.6]} color="#4f7d53" rough={1} cast={false} />
      <Box size={[12, 0.1, 3.4]} position={[12, 0.04, 20.6]} color="#4f7d53" rough={1} cast={false} />
      <InstancedBoxes items={courtyardLights} color="#ffe8bd" emissive="#ffd18c" emissiveIntensity={night ? 2.4 : 0.7} rough={0.4} cast={false} />

      {/* ------------------------------ Podium ------------------------------ */}
      {/* planta baja acristalada */}
      <mesh position={[-3, 2.6, 1]} castShadow receiveShadow>
        <boxGeometry args={[53, 5.2, 25]} />
        <meshStandardMaterial
          map={windowTexture({ cols: 18, rows: 2, seed: 5, litRatio: 0.5, frame: '#1f2a2a', glass: ['#335b66', '#44757f', '#294853', '#568b94'] })}
          emissiveMap={windowTexture({ cols: 18, rows: 2, seed: 5, litRatio: 0.5, frame: '#1f2a2a', glass: ['#335b66', '#44757f', '#294853', '#568b94'] })}
          emissive={night ? '#ffd7a0' : '#000000'}
          emissiveIntensity={night ? 1.25 : 0}
          roughness={0.3}
          metalness={0.35}
        />
      </mesh>
      <InstancedBoxes items={podiumColumns} color="#e8e2d6" rough={0.85} />
      {/* volumen superior */}
      <Box size={[54, 4.6, 26]} position={[-3, 7.5, 1]} color="#e9e4d8" rough={0.85} />
      {/* banda de ventanas + celosía de madera */}
      <mesh position={[-11.5, 7.6, 14.03]} receiveShadow>
        <planeGeometry args={[34, 3.6]} />
        <meshStandardMaterial
          map={windowTexture({ cols: 14, rows: 1, seed: 9, litRatio: 0.6, frame: '#2a3535', glass: ['#3a6470', '#4c808a', '#2e505b', '#63979f'] })}
          emissiveMap={windowTexture({ cols: 14, rows: 1, seed: 9, litRatio: 0.6, frame: '#2a3535', glass: ['#3a6470', '#4c808a', '#2e505b', '#63979f'] })}
          emissive={night ? '#ffd7a0' : '#000000'}
          emissiveIntensity={night ? 1.1 : 0}
          roughness={0.4}
          metalness={0.3}
        />
      </mesh>
      <InstancedBoxes items={podiumFins} color="#b98a5c" rough={0.75} />
      {/* ventanas laterales del podium */}
      <mesh position={[24.03, 7.6, 1]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[20, 1.9]} />
        <meshStandardMaterial color={night ? '#0f1f2a' : '#35525c'} emissive={night ? '#ffd7a0' : '#000'} emissiveIntensity={night ? 0.5 : 0} roughness={0.3} metalness={0.5} />
      </mesh>
      <mesh position={[-30.03, 7.6, 1]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[20, 1.9]} />
        <meshStandardMaterial color={night ? '#0f1f2a' : '#35525c'} emissive={night ? '#ffd7a0' : '#000'} emissiveIntensity={night ? 0.5 : 0} roughness={0.3} metalness={0.5} />
      </mesh>
      {/* rótulo principal sobre el podium */}
      <Sign text="GREEN TOWER" sub="EQUIPETROL NORTE · SANTA CRUZ" position={[15.0, 7.65, 14.1]} height={1.45} color="#143f30" subColor="#a8823c" weight={800} spacing={8} />
      {/* losa de cubierta (deck) */}
      <Box size={[55.4, 0.4, 27.4]} position={[-3, 10.0, 1]} color="#ddd6c8" rough={0.25} metal={0.15} />

      {/* ------------------------- Acceso y canopy -------------------------- */}
      <RBox size={[11.4, 0.38, 5.8]} radius={0.04} position={[-1.5, 5.55, 16.4]} color="#efebe2" rough={0.5} />
      <Box size={[10.8, 0.06, 5.2]} position={[-1.5, 5.34, 16.4]} color="#a9794f" rough={0.75} />
      <InstancedBoxes items={canopyLights} color="#fff2d8" emissive="#ffd9a0" emissiveIntensity={night ? 2.6 : 0.9} rough={0.4} cast={false} />
      <Sign text="GREEN TOWER" position={[-1.5, 5.55, 19.33]} height={0.3} color="#f6f1e6" weight={800} spacing={12} />
      {[-6.9, 3.9].map((x) => (
        <Cyl key={x} args={[0.13, 0.16, 5.35, 14]} position={[x, 2.68, 18.8]} color="#2c3335" rough={0.35} metal={0.6} />
      ))}
      {/* puerta principal */}
      <Box size={[8.6, 3.8, 0.2]} position={[-1.5, 1.9, 13.5]} color="#1f2726" rough={0.4} metal={0.3} />
      <Box size={[7.8, 3.3, 0.05]} position={[-1.5, 1.85, 13.58]} color="#ffe4bc" emissive="#ffcd90" emissiveIntensity={night ? 1.2 : 0.75} rough={0.6} cast={false} />
      <Glass size={[7.9, 3.4, 0.06]} position={[-1.5, 1.85, 13.63]} opacity={0.22} />
      <InstancedBoxes items={doorMullions} color="#16201f" rough={0.35} metal={0.5} />
      {[-0.25, 0.25].map((x) => (
        <Cyl key={x} args={[0.03, 0.03, 0.9, 8]} position={[x, 1.7, 13.76]} color="#d8b26a" rough={0.25} metal={0.9} />
      ))}

      {/* --------------------- Amenities sobre el podium -------------------- */}
      <group>
        {/* piscina entre torres */}
        <Box size={[7.6, 0.08, 7.6]} position={[-3.6, 10.24, 5.7]} color="#e9e2d4" rough={0.7} cast={false} />
        <mesh position={[-3.6, 10.26, 5.7]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[6.8, 6.8]} />
          <meshStandardMaterial
            color={night ? '#1a7fa8' : '#35b9da'}
            emissive={night ? '#2aa7d6' : '#0b6c8f'}
            emissiveIntensity={waterEmissive}
            roughness={0.05}
            metalness={0.4}
          />
        </mesh>
        {/* borde infinito */}
        <Box size={[6.9, 0.3, 0.12]} position={[-3.6, 10.16, 2.24]} color="#9fdfe8" rough={0.1} metal={0.4} emissive="#35b9da" emissiveIntensity={night ? 0.9 : 0.25} cast={false} />
        {/* solárium con reposeras */}
        <Box size={[4.4, 0.04, 8.2]} position={[2.1, 10.225, 6.0]} color="#e3dccd" rough={0.85} cast={false} />
        {[1.0, 2.05, 3.1].map((x) => (
          <Lounger key={x} position={[x, 10.2, 6.6]} rotation={-Math.PI / 2} />
        ))}
        <Cyl args={[0.3, 0.3, 0.05, 14]} position={[2.05, 10.62, 4.0]} color="#f1ece2" rough={0.5} />
        {/* daybeds con pérgola */}
        <Daybed position={[-4.4, 10.2, 11.55]} rotation={Math.PI} />
        {[[-7.4, 10.7], [-1.4, 10.7], [-7.4, 12.7], [-1.4, 12.7]].map(([x, z], i) => (
          <Box key={i} size={[0.16, 2.8, 0.16]} position={[x, 10.2 + 1.4, z]} color="#a9794f" rough={0.75} />
        ))}
        {Array.from({ length: 9 }, (_, i) => (
          <Box key={i} size={[6.3, 0.1, 0.12]} position={[-4.4, 13.02, 10.4 + i * 0.3]} color="#b98a5c" rough={0.8} />
        ))}
        <Box size={[6.4, 0.08, 0.14]} position={[-4.4, 13.1, 10.35]} color="#a9794f" rough={0.75} />
        <Box size={[6.4, 0.08, 0.14]} position={[-4.4, 13.1, 12.95]} color="#a9794f" rough={0.75} />
        {/* palmeras y jardineras en el deck */}
        <Plant variant="palm" position={[-8.3, 10.2, 12.4]} scale={0.62} pot="#e9e2d6" />
        <Plant variant="palm" position={[3.2, 10.2, 12.4]} scale={0.62} pot="#e9e2d6" />
        <Plant variant="round" position={[-8.4, 10.2, 2.2]} scale={0.72} />
        <Plant variant="round" position={[3.3, 10.2, 2.2]} scale={0.72} />
        <Box size={[1.4, 0.55, 5.2]} position={[3.5, 10.47, 8.6]} color="#3f7449" rough={0.95} />
        <Box size={[1.2, 0.5, 5.2]} position={[-8.5, 10.45, 6.6]} color="#3f7449" rough={0.95} />
        {/* barandilla de vidrio del deck frontal */}
        <Glass size={[9, 1.05, 0.05]} position={[12.5, 10.72, 14.7]} opacity={0.2} />
        <Glass size={[9, 1.05, 0.05]} position={[-21, 10.72, 14.7]} opacity={0.2} />
      </group>

      {/* --------------------- Torre residencial (34 pisos) ----------------- */}
      <TowerCore
        position={[res.x, BASE + resH / 2, res.z]}
        size={[res.w, resH, res.d]}
        front={[7, res.floors, 21]}
        side={[6, res.floors, 22]}
        back={[7, res.floors, 23]}
        night={night}
      />
      <InstancedBoxes items={resBalconies.slabs} color="#ece8de" rough={0.75} />
      <InstancedBoxes items={resBalconies.rails} color="#a9d8d4" rough={0.08} metal={0.2} opacity={0.36} cast={false} />
      <InstancedBoxes items={resBalconies.sideSlabs} color="#ece8de" rough={0.75} />
      <InstancedBoxes items={resBalconies.sideRails} color="#a9d8d4" rough={0.08} metal={0.2} opacity={0.36} cast={false} />
      <InstancedBoxes items={resFins} color="#f0ece2" rough={0.6} />
      <InstancedBoxes items={resGreenFins} color="#2aa87f" rough={0.35} metal={0.4} emissive="#1c8a67" emissiveIntensity={night ? 0.7 : 0.12} />
      {/* corona */}
      <Box size={[21, 1.0, 18]} position={[res.x, resTop + 0.5, res.z]} color="#ece8df" rough={0.7} />
      <Box size={[21.2, 0.22, 0.4]} position={[res.x, resTop + 1.15, 7.9]} color="#8ef2cf" emissive="#2fbf8f" emissiveIntensity={night ? 2.6 : 1.1} rough={0.4} cast={false} />
      <Box size={[21.2, 0.22, 0.4]} position={[res.x, resTop + 1.15, -9.9]} color="#8ef2cf" emissive="#2fbf8f" emissiveIntensity={night ? 2.6 : 1.1} rough={0.4} cast={false} />
      <Box size={[0.4, 0.22, 18]} position={[-27.9, resTop + 1.15, res.z]} color="#8ef2cf" emissive="#2fbf8f" emissiveIntensity={night ? 2.6 : 1.1} rough={0.4} cast={false} />
      <Box size={[0.4, 0.22, 18]} position={[-8.1, resTop + 1.15, res.z]} color="#8ef2cf" emissive="#2fbf8f" emissiveIntensity={night ? 2.6 : 1.1} rough={0.4} cast={false} />
      <Box size={[8, 3.2, 7]} position={[res.x + 1, resTop + 2.6, -2]} color="#d6d1c5" rough={0.85} />
      <Cyl args={[0.12, 0.34, 9, 10]} position={[res.x + 2, resTop + 8.6, -2.5]} color="#ddd9d0" rough={0.3} metal={0.7} />
      <Sph radius={0.22} position={[res.x + 2, resTop + 13.2, -2.5]} color="#ff5a4a" emissive="#ff3b2b" emissiveIntensity={night ? 3 : 1.4} detail={1} cast={false} />

      {/* --------------------- Torre de oficinas (30 pisos) ----------------- */}
      <TowerCore
        position={[off.x, BASE + offH / 2, off.z]}
        size={[off.w, offH, off.d]}
        front={[8, off.floors, 31]}
        side={[7, off.floors, 32]}
        back={[8, off.floors, 33]}
        night={night}
        roofColor="#c9c4ba"
      />
      <InstancedBoxes items={offSlabs} color="#ece8de" rough={0.7} />
      <InstancedBoxes items={offFins} color="#f3efe6" rough={0.55} />
      <Box size={[1.0, offH - 0.1, 0.45]} position={[5.55, BASE + offH / 2, 5.16]} color="#2aa87f" rough={0.3} metal={0.4} emissive="#1c8a67" emissiveIntensity={night ? 0.8 : 0.15} />
      {/* corona */}
      <Box size={[17.4, 0.9, 15.4]} position={[off.x, offTop + 0.45, off.z]} color="#ece8df" rough={0.7} />
      <Box size={[17.6, 0.22, 0.4]} position={[off.x, offTop + 1.02, 5.6]} color="#8ef2cf" emissive="#2fbf8f" emissiveIntensity={night ? 2.6 : 1.1} rough={0.4} cast={false} />
      <Box size={[17.6, 0.22, 0.4]} position={[off.x, offTop + 1.02, -9.6]} color="#8ef2cf" emissive="#2fbf8f" emissiveIntensity={night ? 2.6 : 1.1} rough={0.4} cast={false} />
      <Box size={[0.4, 0.22, 15.2]} position={[3.9, offTop + 1.02, off.z]} color="#8ef2cf" emissive="#2fbf8f" emissiveIntensity={night ? 2.6 : 1.1} rough={0.4} cast={false} />
      <Box size={[0.4, 0.22, 15.2]} position={[20.1, offTop + 1.02, off.z]} color="#8ef2cf" emissive="#2fbf8f" emissiveIntensity={night ? 2.6 : 1.1} rough={0.4} cast={false} />
      <Box size={[6.4, 2.6, 5]} position={[off.x, offTop + 2.2, -3.5]} color="#d6d1c5" rough={0.85} />
      <Cyl args={[0.1, 0.28, 7, 10]} position={[off.x + 1.2, offTop + 6.6, -4]} color="#ddd9d0" rough={0.3} metal={0.7} />
      <Sph radius={0.2} position={[off.x + 1.2, offTop + 10.2, -4]} color="#ff5a4a" emissive="#ff3b2b" emissiveIntensity={night ? 3 : 1.4} detail={1} cast={false} />
      <Sign text="GREEN TOWER" sub="OFICINAS" position={[off.x, offTop + 2.0, -0.93]} height={1.15} color="#f4efe4" subColor="#8ef2cf" weight={800} spacing={8} />

      {/* --------------------------- Entorno urbano -------------------------- */}
      {neighbors.map((b, i) => {
        const [w, h] = b.s
        const tex = windowTexture({
          cols: Math.max(3, Math.round(w / 2.6)),
          rows: Math.max(4, Math.round(h / 3.3)),
          seed: b.seed,
          litRatio: 0.32,
          frame: night ? '#1a2428' : '#3d4a4b',
          glass: ['#4d6c76', '#5e8791', '#3f5d68', '#6f9ea7'],
        })
        return (
          <mesh key={i} position={[b.p[0], h / 2, b.p[2]]} castShadow receiveShadow>
            <boxGeometry args={b.s} />
            <meshStandardMaterial
              color={night ? '#9aa9b4' : '#c9c4b8'}
              map={tex}
              emissiveMap={tex}
              emissive={night ? '#ffd8a4' : '#000000'}
              emissiveIntensity={night ? 1.0 : 0}
              roughness={0.7}
              metalness={0.15}
            />
          </mesh>
        )
      })}

      {trees.map(([x, , z, s, tone], i) => (
        <Tree key={i} position={[x, 0, z]} scale={s} tone={tone} />
      ))}

      {/* autos en la avenida */}
      <Car position={[-16, 0.04, 29.2]} color="#ece9e2" />
      <Car position={[8, 0.04, 32.6]} rotation={Math.PI} color="#27463d" dark />
      <Car position={[32, 0.04, 29.2]} color="#b7b9bd" />

      {/* luces de acento nocturnas */}
      {night && (
        <>
          <pointLight position={[-1.5, 7.5, 20]} color="#ffc182" intensity={220} distance={52} decay={2} />
          <pointLight position={[-3.5, 12.5, 6]} color="#54d7ff" intensity={90} distance={30} decay={2} />
          <pointLight position={[12, 114, 8]} color="#54f0c0" intensity={160} distance={60} decay={2} />
          <pointLight position={[-18, 124, 10]} color="#54f0c0" intensity={160} distance={60} decay={2} />
        </>
      )}
    </group>
  )
}
