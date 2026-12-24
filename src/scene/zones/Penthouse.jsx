import { useMemo } from 'react'
import { Box, RBox, Cyl, Sph, Cone, Glass, ArtFrame, InstancedBoxes, DirLight, PointLight, Plant, CityBackdrop, Rug } from '../../three/kit'
import { Sofa, Armchair, CoffeeTable, Chair, DiningSet, Nightstand, Sideboard, BarStool, Lounger, Umbrella, FloorLamp, Pendant } from '../../three/furniture'

const SLAT = '#9c7350'
const WOOD = '#8b6a48'

/** Guirnalda de bombillas a lo largo de una línea con caída en catenaria */
function StringLights({ x, z0, z1, y, count = 12, sag = 0.38, night = false }) {
  const bulbs = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const t = (i + 0.5) / count
        return { z: z0 + (z1 - z0) * t, y: y - sag * Math.sin(Math.PI * t) }
      }),
    [z0, z1, y, count, sag],
  )
  return (
    <group>
      {bulbs.map((b, i) => (
        <Sph
          key={i}
          radius={0.05}
          position={[x, b.y, b.z]}
          color="#fff2d6"
          emissive="#ffd08a"
          emissiveIntensity={night ? 3.0 : 0.85}
          rough={0.4}
          detail={1}
          cast={false}
        />
      ))}
    </group>
  )
}

function Flame({ x, z = 0, h = 0.34, color = '#ffb24d', core = '#fff0b8' }) {
  return (
    <group position={[x, 0.46, z]}>
      <Cone args={[0.085, h, 8]} position={[0, h / 2, 0]} rotation={[0, x * 2.1, 0]} color={color} emissive="#ff7a1f" emissiveIntensity={3.2} rough={0.6} cast={false} />
      <Cone args={[0.045, h * 0.62, 8]} position={[0, h * 0.36, 0]} rotation={[0, x * 1.4, 0]} color={core} emissive="#ffd27a" emissiveIntensity={3.8} rough={0.6} cast={false} />
    </group>
  )
}

export default function Penthouse({ mode = 'day' }) {
  const night = mode === 'night'

  const featureSlats = useMemo(() => {
    const arr = []
    for (let x = -10.72; x <= -2.28; x += 0.16) arr.push({ position: [x, 1.62, -8.44], size: [0.07, 3.1, 0.06] })
    return arr
  }, [])

  const floorPlanks = useMemo(
    () => Array.from({ length: 11 }, (_, i) => ({ position: [-10.7 + i * 0.85, 0.085, -5.0], size: [0.012, 0.006, 7.2] })),
    [],
  )

  const kitchenFronts = useMemo(
    () => Array.from({ length: 12 }, (_, i) => ({ position: [-7.0 + i * 0.33, 0.5, -2.27], size: [0.3, 0.86, 0.05] })),
    [],
  )

  const pergolaSlats = useMemo(
    () => Array.from({ length: 22 }, (_, i) => ({ position: [-9.15 + i * 0.35, 3.24, 4.6], size: [0.09, 0.13, 5.15] })),
    [],
  )

  const fireFlames = useMemo(
    () => [
      { x: -0.95, h: 0.3 }, { x: -0.62, h: 0.42 }, { x: -0.3, h: 0.34 }, { x: 0.0, h: 0.48 },
      { x: 0.3, h: 0.36 }, { x: 0.62, h: 0.44 }, { x: 0.95, h: 0.3 },
    ],
    [],
  )

  const glassMullions = useMemo(() => {
    const arr = [-8.5, -6.75, -5.0, -3.25, -1.5].map((z) => ({ position: [-2.0, 1.62, z], size: [0.09, 3.24, 0.09] }))
    ;[-11.0, -8.75, -6.5, -4.25, -2.0].forEach((x) => arr.push({ position: [x, 1.62, -1.5], size: [0.09, 3.24, 0.09] }))
    return arr
  }, [])

  const waterColor = night ? '#1274a3' : '#22a0c9'
  const waterEmissive = night ? '#2aa7d6' : '#0c6f93'
  const waterIntensity = night ? 1.2 : 0.22

  return (
    <group>
      {/* ------------------------------ Luces ------------------------------- */}
      {night ? (
        <>
          <hemisphereLight args={['#2a3f6e', '#0c131c', 0.6]} />
          <ambientLight intensity={0.14} />
          <DirLight position={[-14, 24, -8]} target={[0, 0, 0]} color="#8fa8ff" intensity={0.62} size={22} far={100} />
          <PointLight position={[5.75, 0.8, -5.35]} color="#3fd0ff" intensity={60} distance={17} />
          <PointLight position={[5.0, 1.15, 2.3]} color="#ff8a3c" intensity={46} distance={10} />
          <PointLight position={[-5.5, 2.6, 4.6]} color="#ffc98a" intensity={34} distance={13} />
          <PointLight position={[-6.5, 2.6, -5.2]} color="#ffd0a0" intensity={34} distance={12} />
          <PointLight position={[-5.2, 2.1, -2.2]} color="#ffd0a0" intensity={14} distance={8} />
          <PointLight position={[-9.2, 2.2, -2.95]} color="#ffd0a0" intensity={13} distance={7} />
          <PointLight position={[10.5, 2.2, 5.2]} color="#ffc98a" intensity={12} distance={8} />
        </>
      ) : (
        <>
          <hemisphereLight args={['#ffd9b0', '#5a4a42', 0.75]} />
          <ambientLight intensity={0.14} />
          {/* sol bajo de atardecer: luz cálida desde atrás para recortar el skyline */}
          <DirLight position={[-26, 17, -20]} target={[0, 0.5, 0]} color="#ffbe74" intensity={3.1} size={24} far={110} />
          <directionalLight position={[15, 11, 18]} color="#ffe6c8" intensity={0.62} />
          <PointLight position={[5.0, 1.15, 2.3]} color="#ff8a3c" intensity={8} distance={6} />
          <PointLight position={[-6.5, 2.5, -5.2]} color="#ffd0a0" intensity={14} distance={10} />
          <PointLight position={[-9.2, 2.1, -2.95]} color="#ffd0a0" intensity={9} distance={7} />
          <PointLight position={[-5.5, 2.6, 4.6]} color="#ffc98a" intensity={10} distance={10} />
        </>
      )}

      {/* ------------------------------ Deck (con hueco para piscina) ------- */}
      {/* ala izquierda: cubre también el interior del penthouse */}
      <Box size={[14, 0.6, 18]} position={[-5, -0.3, 0]} color="#d6c9b3" rough={0.85} />
      {/* ala derecha */}
      <Box size={[2.5, 0.6, 18]} position={[10.75, -0.3, 0]} color="#d6c9b3" rough={0.85} />
      {/* delante de la piscina */}
      <Box size={[7.5, 0.6, 12.2]} position={[5.75, -0.3, 2.9]} color="#d6c9b3" rough={0.85} />
      {/* junta decorativa de la zona de fire pit */}
      <Rug position={[5.0, 0.016, 2.3]} size={[5.0, 3.4]} color="#c9bca6" accent="#bbae97" />

      {/* ------------------------------ Volumen interior -------------------- */}
      {/* suelo de madera */}
      <Box size={[9.3, 0.1, 7.3]} position={[-6.5, 0.05, -5.0]} color="#c49d72" rough={0.55} />
      <InstancedBoxes items={floorPlanks} color="#ab855c" rough={0.6} cast={false} />
      {/* muro de fondo con listones */}
      <Box size={[9.3, 3.4, 0.2]} position={[-6.5, 1.62, -8.6]} color="#3a2a20" rough={0.8} />
      <InstancedBoxes items={featureSlats} color={SLAT} rough={0.72} />
      <Box size={[9.3, 0.16, 0.3]} position={[-6.5, 0.08, -8.46]} color="#2a2019" rough={0.6} />
      {/* muro izquierdo */}
      <Box size={[0.2, 3.4, 7.3]} position={[-11.1, 1.62, -5.0]} color="#e7e0d4" rough={0.92} />
      <ArtFrame position={[-10.98, 2.0, -6.2]} rotation={[0, Math.PI / 2, 0]} size={[1.5, 1.15]} seed={83} frameColor="#b08a5c" />
      <ArtFrame position={[-10.98, 1.95, -8.0]} rotation={[0, Math.PI / 2, 0]} size={[0.8, 1.0]} seed={92} frameColor="#1c1a17" />
      {/* techo con voladizo hacia la terraza */}
      <Box size={[10.1, 0.3, 8.4]} position={[-6.35, 3.38, -4.8]} color="#e9e3d7" rough={0.92} />
      <Box size={[6.4, 0.08, 0.18]} position={[-6.5, 3.2, -6.9]} color="#fff3dd" emissive="#ffe1b2" emissiveIntensity={2.1} cast={false} />
      <Box size={[6.4, 0.08, 0.18]} position={[-6.5, 3.2, -3.0]} color="#fff3dd" emissive="#ffe1b2" emissiveIntensity={2.1} cast={false} />
      {/* fachada acristalada (derecha y frontal) */}
      <Glass size={[0.05, 3.2, 7.0]} position={[-2.0, 1.62, -5.0]} opacity={0.13} color="#cfe9e2" />
      <Glass size={[9.0, 3.2, 0.05]} position={[-6.5, 1.62, -1.5]} opacity={0.13} color="#cfe9e2" />
      <InstancedBoxes items={glassMullions} color="#23282a" rough={0.35} metal={0.55} />
      <Box size={[0.1, 0.1, 7.1]} position={[-2.0, 3.2, -5.0]} color="#23282a" rough={0.35} metal={0.55} />
      <Box size={[9.1, 0.1, 0.1]} position={[-6.5, 3.2, -1.5]} color="#23282a" rough={0.35} metal={0.55} />
      <Box size={[0.1, 0.08, 7.1]} position={[-2.0, 0.06, -5.0]} color="#23282a" rough={0.35} metal={0.55} />
      <Box size={[9.1, 0.08, 0.1]} position={[-6.5, 0.06, -1.5]} color="#23282a" rough={0.35} metal={0.55} />
      {/* puerta corrediza marcada en el ventanal frontal */}
      <Box size={[0.05, 2.6, 0.07]} position={[-8.75, 1.35, -1.44]} color="#c9a35a" rough={0.3} metal={0.8} />
      <Box size={[0.05, 2.6, 0.07]} position={[-7.25, 1.35, -1.44]} color="#c9a35a" rough={0.3} metal={0.8} />
      <Box size={[1.55, 0.07, 0.07]} position={[-8.0, 2.68, -1.44]} color="#c9a35a" rough={0.3} metal={0.8} />

      {/* ------------------------------ Interior: living -------------------- */}
      <Rug position={[-6.5, 0.108, -5.9]} size={[4.8, 3.3]} color="#d8cfc0" accent="#c7bca9" />
      <Sideboard position={[-6.5, 0.1, -8.2]} width={3.2} height={0.62} depth={0.42} color="#3b332c" top="#d8cdb9" />
      <ArtFrame position={[-6.5, 2.42, -8.38]} size={[2.3, 1.15]} seed={64} frameColor="#b08a5c" />
      <Sofa position={[-6.5, 0.1, -6.45]} rotation={0} color="#cfc5b4" seats={3} accent={['#1f4d3d', '#d8b26a']} />
      <CoffeeTable position={[-6.5, 0.1, -5.05]} radius={0.66} top="#efe9df" base="#b88d5c" />
      <Armchair position={[-8.95, 0.1, -5.0]} rotation={Math.PI / 2} color="#b9ad9a" accent="#d8b26a" />
      <Armchair position={[-4.05, 0.1, -5.0]} rotation={-Math.PI / 2} color="#b3a793" accent="#1f4d3d" />
      <FloorLamp position={[-10.25, 0.1, -6.5]} height={1.9} />
      <Nightstand position={[-10.3, 0.1, -7.35]} color="#4a3a2e" top="#d8cdb9" />
      <Plant position={[-2.75, 0.1, -7.95]} variant="snake" scale={1.25} pot="#2a2f2d" />
      <Plant position={[-2.7, 0.1, -1.95]} variant="round" scale={0.9} pot="#efe9df" />
      {/* lámparas colgantes del living */}
      <Pendant position={[-7.5, 2.55, -5.9]} drop={1.1} radius={0.22} color="#f3e3c8" />
      <Pendant position={[-5.5, 2.55, -5.9]} drop={1.1} radius={0.22} color="#f3e3c8" />

      {/* ------------------------------ Interior: comedor ---------------- */}
      <DiningSet position={[-9.0, 0.1, -3.05]} rotation={0} size={[1.75, 0.92]} top="#e8e0d2" base="#3a332d" chairColor="#c8b394" chairs={6} />
      <Pendant position={[-9.42, 2.38, -3.05]} drop={1.36} radius={0.16} color="#f3e3c8" />
      <Pendant position={[-8.58, 2.38, -3.05]} drop={1.36} radius={0.16} color="#f3e3c8" />

      {/* ------------------------------ Interior: bar de cocina -------- */}
      <RBox size={[4.1, 0.9, 0.62]} radius={0.02} position={[-5.1, 0.55, -1.95]} color="#2f4a40" rough={0.55} />
      <InstancedBoxes items={kitchenFronts} color={SLAT} rough={0.72} />
      <Box size={[4.25, 0.06, 0.74]} position={[-5.1, 1.0, -1.95]} color="#f1ede5" rough={0.22} />
      <Box size={[4.25, 0.95, 0.06]} position={[-5.1, 1.5, -1.6]} color="#3a2a20" rough={0.8} />
      <Box size={[4.1, 0.04, 0.1]} position={[-5.1, 1.06, -1.58]} color="#ffe6bd" emissive="#ffd9a0" emissiveIntensity={2.2} cast={false} />
      <Box size={[0.6, 0.014, 0.4]} position={[-6.3, 1.035, -1.95]} color="#9aa1a3" rough={0.3} metal={0.8} />
      <Cyl args={[0.018, 0.018, 0.32, 10]} position={[-6.3, 1.18, -2.2]} color="#d8b26a" rough={0.25} metal={0.9} />
      <Cyl args={[0.018, 0.018, 0.22, 10]} position={[-6.3, 1.34, -2.1]} rotation={[Math.PI / 2, 0, 0]} color="#d8b26a" rough={0.25} metal={0.9} />
      <Plant position={[-3.4, 1.04, -1.95]} variant="bush" scale={0.4} pot="#efe9df" />
      {[-6.3, -5.1, -3.9].map((x) => (
        <BarStool key={x} position={[x, 0.1, -2.58]} rotation={0} seat="#b98a5c" height={0.76} />
      ))}
      <Pendant position={[-6.3, 2.2, -1.95]} drop={1.7} radius={0.14} color="#f3e3c8" />
      <Pendant position={[-5.1, 2.2, -1.95]} drop={1.7} radius={0.14} color="#f3e3c8" />
      <Pendant position={[-3.9, 2.2, -1.95]} drop={1.7} radius={0.14} color="#f3e3c8" />

      {/* ------------------------------ Piscina privada --------------------- */}
      {/* vaso */}
      <Box size={[7.5, 0.12, 4.3]} position={[5.75, -1.32, -5.35]} color="#78cfe0" rough={0.35} />
      <Box size={[0.1, 1.32, 4.3]} position={[2.06, -0.66, -5.35]} color="#8fd8e5" rough={0.35} />
      <Box size={[0.1, 1.32, 4.3]} position={[9.44, -0.66, -5.35]} color="#8fd8e5" rough={0.35} />
      <Box size={[7.5, 1.34, 0.1]} position={[5.75, -0.65, -7.52]} color="#8fd8e5" rough={0.35} />
      <Box size={[7.5, 1.32, 0.1]} position={[5.75, -0.66, -3.16]} color="#8fd8e5" rough={0.35} />
      {/* agua */}
      <mesh position={[5.75, -0.64, -5.35]} renderOrder={1}>
        <boxGeometry args={[7.32, 1.18, 4.22]} />
        <meshPhysicalMaterial
          color={waterColor}
          emissive={waterEmissive}
          emissiveIntensity={waterIntensity}
          transparent
          opacity={0.74}
          roughness={0.04}
          metalness={0.25}
          clearcoat={1}
          depthWrite={false}
        />
      </mesh>
      {/* borde infinito */}
      <Box size={[7.62, 0.34, 0.12]} position={[5.75, -0.16, -7.6]} color="#9fe6f2" emissive="#4cc4e2" emissiveIntensity={night ? 1.5 : 0.5} rough={0.1} metal={0.3} cast={false} />
      <Box size={[7.3, 0.04, 0.36]} position={[5.75, -0.36, -7.82]} color="#2d7c95" rough={0.2} metal={0.2} cast={false} />
      {/* escalones sumergidos */}
      {[0, 1, 2].map((i) => (
        <Box key={i} size={[1.2, 0.26, 0.5]} position={[2.72, -1.25 + i * 0.26, -3.45]} color="#9fe0ec" rough={0.4} cast={false} />
      ))}
      {/* coping */}
      <Box size={[7.7, 0.05, 0.34]} position={[5.75, 0.025, -3.03]} color="#efe8da" rough={0.6} cast={false} />
      <Box size={[0.3, 0.05, 4.5]} position={[1.94, 0.025, -5.35]} color="#efe8da" rough={0.6} cast={false} />
      <Box size={[0.3, 0.05, 4.5]} position={[9.56, 0.025, -5.35]} color="#efe8da" rough={0.6} cast={false} />

      {/* ------------------------------ Fire pit lounge -------------------- */}
      <group position={[5.0, 0, 2.3]}>
        <RBox size={[2.9, 0.36, 0.82]} radius={0.05} position={[0, 0.18, 0]} color="#4a4a47" rough={0.7} />
        <Box size={[3.0, 0.06, 0.92]} position={[0, 0.39, 0]} color="#2b2b29" rough={0.55} />
        <Box size={[2.3, 0.04, 0.42]} position={[0, 0.43, 0]} color="#161616" rough={0.6} />
        <Box size={[2.1, 0.05, 0.3]} position={[0, 0.45, 0]} color="#ff8a3a" emissive="#ff6a1a" emissiveIntensity={night ? 3.0 : 2.2} rough={0.7} cast={false} />
        {night && (
          <>
            <Sph radius={0.09} position={[-0.6, 0.5, 0]} color="#ffb24d" emissive="#ff8a2a" emissiveIntensity={3.0} cast={false} />
            <Sph radius={0.09} position={[0.2, 0.5, 0.02]} color="#ffb24d" emissive="#ff8a2a" emissiveIntensity={3.0} cast={false} />
            <Sph radius={0.09} position={[0.8, 0.5, -0.02]} color="#ffb24d" emissive="#ff8a2a" emissiveIntensity={3.0} cast={false} />
          </>
        )}
      </group>
      {fireFlames.map((f) => (
        <Flame key={f.x} x={5.0 + f.x} z={2.3} h={night ? f.h * 1.25 : f.h} />
      ))}
      <Sofa position={[5.0, 0, 0.95]} rotation={0} color="#d3c9b8" seats={2} accent={['#1f4d3d', '#d8b26a']} />
      <Sofa position={[5.0, 0, 3.65]} rotation={Math.PI} color="#cdc2b0" seats={2} accent={['#d8b26a', '#2f6f5a']} />
      <Armchair position={[2.15, 0, 2.3]} rotation={Math.PI / 2} color="#bcb09c" accent="#d8b26a" />
      <Armchair position={[7.85, 0, 2.3]} rotation={-Math.PI / 2} color="#bcb09c" accent="#1f4d3d" />
      {/* mesas auxiliares */}
      <Cyl args={[0.24, 0.24, 0.04, 22]} position={[3.25, 0.48, 1.15]} color="#e9e2d6" rough={0.4} />
      <Cyl args={[0.03, 0.03, 0.46, 10]} position={[3.25, 0.24, 1.15]} color="#2a2c2b" rough={0.4} metal={0.5} />
      <Cyl args={[0.24, 0.24, 0.04, 22]} position={[6.75, 0.48, 3.45]} color="#e9e2d6" rough={0.4} />
      <Cyl args={[0.03, 0.03, 0.46, 10]} position={[6.75, 0.24, 3.45]} color="#2a2c2b" rough={0.4} metal={0.5} />

      {/* ------------------------------ Pérgola + comedor exterior -------- */}
      {[[-9.3, 2.1], [-1.7, 2.1], [-9.3, 7.0], [-1.7, 7.0]].map(([x, z], i) => (
        <Box key={i} size={[0.18, 3.1, 0.18]} position={[x, 1.55, z]} color={WOOD} rough={0.75} />
      ))}
      <Box size={[0.18, 0.2, 5.1]} position={[-9.3, 3.06, 4.55]} color={WOOD} rough={0.75} />
      <Box size={[0.18, 0.2, 5.1]} position={[-1.7, 3.06, 4.55]} color={WOOD} rough={0.75} />
      <Box size={[7.8, 0.16, 0.16]} position={[-5.5, 3.12, 2.1]} color={WOOD} rough={0.75} />
      <Box size={[7.8, 0.16, 0.16]} position={[-5.5, 3.12, 7.0]} color={WOOD} rough={0.75} />
      <InstancedBoxes items={pergolaSlats} color="#a9794f" rough={0.75} />
      {/* guirnaldas */}
      {[-8.45, -6.75, -4.25, -2.55].map((x) => (
        <StringLights key={x} x={x} z0={2.12} z1={6.98} y={3.02} count={12} sag={0.45} night={night} />
      ))}
      {/* mesa para 8 */}
      <group position={[-5.5, 0, 4.6]}>
        <RBox size={[2.9, 0.07, 1.1]} radius={0.025} position={[0, 0.75, 0]} color="#e8e0d2" rough={0.45} />
        {[-1.05, 1.05].map((x) => (
          <RBox key={x} size={[0.12, 0.72, 0.92]} radius={0.02} position={[x, 0.36, 0]} color="#2c2c2b" rough={0.55} />
        ))}
        <Box size={[2.2, 0.03, 0.14]} position={[0, 0.64, 0]} color="#2c2c2b" rough={0.55} />
        {/* mantel camino + vajilla */}
        <Box size={[2.5, 0.012, 0.36]} position={[0, 0.79, 0]} color="#b7a98e" rough={0.95} cast={false} />
        <Cyl args={[0.09, 0.12, 0.26, 16]} position={[-0.5, 0.92, 0]} color="#2f6f5a" rough={0.35} />
        <Sph radius={0.13} position={[-0.5, 1.1, 0]} color="#f4efe4" flat />
        <Cyl args={[0.05, 0.05, 0.05, 14]} position={[0.15, 0.835, 0]} color="#fff3da" emissive="#ffd9a0" emissiveIntensity={2.0} cast={false} />
        <Cyl args={[0.05, 0.05, 0.05, 14]} position={[0.55, 0.835, 0.04]} color="#fff3da" emissive="#ffd9a0" emissiveIntensity={2.0} cast={false} />
        {[-0.85, -0.6, -0.35, 0.35, 0.75, 0.98].map((x, i) => (
          <group key={x}>
            <Cyl args={[0.12, 0.12, 0.018, 18]} position={[x, 0.795, i % 2 ? 0.3 : -0.3]} color="#f6f2ea" rough={0.3} />
            <Cyl args={[0.035, 0.03, 0.1, 12]} position={[x + 0.14, 0.845, i % 2 ? 0.34 : -0.26]} color="#cfe3e6" rough={0.1} metal={0.2} />
          </group>
        ))}
      </group>
      {[-6.6, -5.5, -4.4].map((x) => (
        <Chair key={`s${x}`} position={[x, 0, 5.54]} rotation={Math.PI} color="#b99c78" leg="#2a2622" />
      ))}
      {[-6.6, -5.5, -4.4].map((x) => (
        <Chair key={`n${x}`} position={[x, 0, 3.66]} rotation={0} color="#b99c78" leg="#2a2622" />
      ))}
      <Chair position={[-7.36, 0, 4.6]} rotation={Math.PI / 2} color="#3a4a44" leg="#c9a35a" />
      <Chair position={[-3.64, 0, 4.6]} rotation={-Math.PI / 2} color="#3a4a44" leg="#c9a35a" />
      <Pendant position={[-6.4, 2.36, 4.6]} drop={1.46} radius={0.19} color="#f3e3c8" />
      <Pendant position={[-4.6, 2.36, 4.6]} drop={1.46} radius={0.19} color="#f3e3c8" />
      {/* churrasquera / BBQ */}
      <group position={[-8.72, 0, 4.6]}>
        <Box size={[0.72, 0.92, 2.3]} position={[0, 0.46, 0]} color="#4a443e" rough={0.75} />
        <Box size={[0.8, 0.07, 2.4]} position={[0, 0.955, 0]} color="#d8d1c4" rough={0.4} />
        <Box size={[0.5, 0.03, 1.0]} position={[0.04, 0.995, -0.3]} color="#181a1c" rough={0.4} metal={0.7} />
        {Array.from({ length: 9 }, (_, i) => (
          <Box key={i} size={[0.44, 0.02, 0.02]} position={[0.04, 1.02, -0.75 + i * 0.115]} color="#c9ccd0" rough={0.3} metal={0.8} />
        ))}
        <Box size={[0.1, 1.15, 2.3]} position={[-0.36, 1.56, 0]} color="#5a5249" rough={0.85} />
        <Box size={[0.78, 0.08, 2.4]} position={[-0.06, 2.16, 0]} color="#5a5249" rough={0.85} />
        <Cyl args={[0.09, 0.09, 0.05, 20]} position={[0.04, 1.015, 0.72]} color="#2a2c2d" rough={0.5} metal={0.5} />
        <Box size={[0.3, 0.04, 0.42]} position={[0.02, 1.02, 0.58]} color="#b88d5c" rough={0.7} />
      </group>

      {/* ------------------------------ Mirador 360° ----------------------- */}
      <Lounger position={[9.95, 0, 5.45]} rotation={Math.PI} cushion="#f3eee4" frame={WOOD} towel="#2f8f78" />
      <Lounger position={[11.05, 0, 5.45]} rotation={Math.PI} cushion="#f3eee4" frame={WOOD} towel="#d8b26a" />
      <Cyl args={[0.22, 0.22, 0.04, 20]} position={[10.5, 0.42, 4.15]} color="#eee8de" rough={0.4} />
      <Cyl args={[0.03, 0.03, 0.4, 10]} position={[10.5, 0.2, 4.15]} color={WOOD} rough={0.5} metal={0.3} />
      <Cyl args={[0.17, 0.18, 0.03, 20]} position={[10.5, 0.015, 4.15]} color={WOOD} rough={0.5} metal={0.3} />
      <Cyl args={[0.04, 0.05, 0.16, 12]} position={[10.56, 0.52, 4.18]} color="#2fbf8f" rough={0.3} />
      <Umbrella position={[10.35, 0, 4.0]} radius={1.35} fabric="#f3ecdd" height={2.5} rot={0.5} />
      <Plant position={[11.15, 0, 8.15]} variant="palm" scale={0.9} pot="#e3dccf" />

      {/* ------------------------------ Palmeras y jardineras --------------- */}
      <Plant variant="palm" position={[-11.15, 0, -8.05]} scale={0.95} pot="#e3dccf" />
      <Plant variant="palm" position={[0.65, 0, -8.1]} scale={0.82} pot="#e3dccf" />
      <Plant variant="palm" position={[11.15, 0, -8.05]} scale={0.9} pot="#e3dccf" />
      <Plant variant="round" position={[-11.2, 0, 0.8]} scale={0.8} pot="#e9e2d6" />
      <Plant variant="snake" position={[1.35, 0, 0.35]} scale={1.25} pot="#e9e2d6" />
      <Plant variant="bush" position={[8.55, 0, 0.35]} scale={0.85} pot="#b58a60" />
      <Plant variant="round" position={[-0.4, 0, -8.1]} scale={0.7} pot="#e9e2d6" />

      {/* ------------------------------ Barandas de cristal ---------------- */}
      {/* borde izquierdo y derecho */}
      <Glass size={[0.05, 1.05, 18]} position={[-11.95, 0.58, 0]} opacity={0.18} />
      <Box size={[0.07, 0.05, 18.05]} position={[-11.95, 1.12, 0]} color="#3a3c3b" rough={0.35} metal={0.6} />
      <Glass size={[0.05, 1.05, 18]} position={[11.95, 0.58, 0]} opacity={0.18} />
      <Box size={[0.07, 0.05, 18.05]} position={[11.95, 1.12, 0]} color="#3a3c3b" rough={0.35} metal={0.6} />
      {/* borde frontal */}
      <Glass size={[23.9, 1.05, 0.05]} position={[0, 0.58, 8.95]} opacity={0.18} />
      <Box size={[23.95, 0.05, 0.07]} position={[0, 1.12, 8.95]} color="#3a3c3b" rough={0.35} metal={0.6} />
      {/* borde trasero, a ambos lados de la piscina */}
      <Glass size={[13.85, 1.05, 0.05]} position={[-4.97, 0.58, -8.95]} opacity={0.18} />
      <Box size={[13.9, 0.05, 0.07]} position={[-4.97, 1.12, -8.95]} color="#3a3c3b" rough={0.35} metal={0.6} />
      <Glass size={[2.45, 1.05, 0.05]} position={[10.75, 0.58, -8.95]} opacity={0.18} />
      <Box size={[2.5, 0.05, 0.07]} position={[10.75, 1.12, -8.95]} color="#3a3c3b" rough={0.35} metal={0.6} />
      {[[-11.95, 8.95], [11.95, 8.95], [-11.95, -8.95], [11.95, -8.95], [1.98, -8.95], [9.52, -8.95], [11.95, 0], [-11.95, 0]].map(([x, z], i) => (
        <Box key={i} size={[0.06, 1.1, 0.06]} position={[x, 0.58, z]} color="#3a3c3b" rough={0.35} metal={0.6} />
      ))}

      {/* ------------------------------ Skyline ---------------------------- */}
      <CityBackdrop
        position={[0, 0, 0]}
        mode={mode}
        seed={37}
        count={46}
        spread={230}
        zNear={22}
        zFar={108}
        baseY={-118}
        topMin={-92}
        topMax={10}
        ground={night ? '#111827' : '#8a7b70'}
        buildingColor={night ? '#2f3644' : '#8a8178'}
        lit={0.5}
      />
    </group>
  )
}
