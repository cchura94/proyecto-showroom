import { useMemo } from 'react'
import { Box, RBox, Cyl, Sph, Torus, Glass, Sign, ArtFrame, TV, InstancedBoxes, DirLight, PointLight, Plant } from '../../three/kit'
import { Sofa, CoffeeTable, Sideboard, FloorLamp, PALETTE } from '../../three/furniture'

const GREENS = ['#2e6a45', '#3c8454', '#4f9a63', '#255840', '#6aa86b', '#35805a', '#4a8f5c']

function GreenWall() {
  const blobs = useMemo(() => {
    let s = 97
    const rnd = () => {
      s = (s * 16807) % 2147483647
      return (s - 1) / 2147483646
    }
    return Array.from({ length: 52 }, () => ({
      p: [-7.35 + rnd() * 5.45, 0.62 + rnd() * 5.3, -7.83 + rnd() * 0.1],
      r: 0.2 + rnd() * 0.2,
      c: GREENS[Math.floor(rnd() * GREENS.length)],
    }))
  }, [])
  return (
    <group>
      <Box size={[5.9, 5.9, 0.12]} position={[-4.65, 3.35, -7.95]} color="#173326" rough={0.95} />
      {blobs.map((b, i) => (
        <Sph key={i} radius={b.r} position={b.p} scale={[1, 1, 0.5]} color={b.c} rough={0.92} flat detail={1} />
      ))}
      <Box size={[5.5, 0.05, 0.1]} position={[-4.65, 6.32, -7.8]} color="#fff0d4" emissive="#ffd9a0" emissiveIntensity={2.2} cast={false} />
      <Box size={[5.9, 0.12, 0.5]} position={[-4.65, 0.36, -7.72]} color="#c9c1b2" rough={0.6} />
    </group>
  )
}

function Elevator({ z }) {
  return (
    <group>
      {/* marco */}
      <Box size={[0.14, 3.0, 1.62]} position={[10.9, 1.5, z]} color="#2a2c2d" rough={0.35} metal={0.6} />
      {/* hojas */}
      <Box size={[0.06, 2.72, 0.7]} position={[10.82, 1.38, z - 0.365]} color="#b9a680" rough={0.25} metal={0.85} />
      <Box size={[0.06, 2.72, 0.7]} position={[10.82, 1.38, z + 0.365]} color="#b9a680" rough={0.25} metal={0.85} />
      <Box size={[0.065, 2.72, 0.025]} position={[10.815, 1.38, z]} color="#3a3330" rough={0.5} metal={0.4} />
      {/* indicador */}
      <Box size={[0.04, 0.2, 0.46]} position={[10.8, 3.16, z]} color="#ffe5b6" emissive="#ffcf8a" emissiveIntensity={1.6} rough={0.4} cast={false} />
    </group>
  )
}

function Lounge({ color = PALETTE }) {
  return (
    <group>
      {/* alfombra */}
      <Box size={[6.0, 0.025, 4.4]} position={[-5.9, 0.014, 2.6]} color="#c7bfae" rough={1} cast={false} />
      <Box size={[5.5, 0.028, 3.9]} position={[-5.9, 0.016, 2.6]} color="#d7d0c1" rough={1} cast={false} />
      <Sofa position={[-5.9, 0, 0.85]} rotation={0} color="#b3aca0" seats={3} accent={['#1f4d3d', '#d8b26a']} />
      <Sofa position={[-5.9, 0, 4.35]} rotation={Math.PI} color="#b3aca0" seats={3} accent={['#d8b26a', '#1f4d3d']} />
      <CoffeeTable position={[-5.9, 0, 2.6]} radius={0.62} top="#efe9df" base="#b88d5c" />
      <FloorLamp position={[-8.5, 0, 4.4]} height={1.8} />
      <Plant position={[-8.7, 0, 0.2]} variant="round" scale={1.05} pot="#2a2f2d" />
      <ArtFrame position={[-10.96, 3.5, 2.6]} rotation={[0, Math.PI / 2, 0]} size={[1.7, 2.1]} seed={4} />
      <Cyl args={[0.22, 0.18, 0.42, 18]} position={[-2.9, 0.21, 4.9]} color="#e9e2d6" rough={0.5} />
      <Sph radius={0.3} position={[-2.9, 0.72, 4.9]} scale={[1, 0.9, 1]} color={GREENS[2]} flat />
      <Box size={[0.9, 0.04, 0.9]} position={[-2.9, 0.03, 4.9]} color={color.gold} rough={0.4} metal={0.5} cast={false} />
    </group>
  )
}

export default function Lobby({ mode = 'day' }) {
  const slats = useMemo(() => {
    const arr = []
    for (let x = -2.62; x <= 2.62; x += 0.12) arr.push({ position: [x, 0.56, -3.19], size: [0.055, 1.0, 0.07] })
    return arr
  }, [])

  const wallSlats = useMemo(() => {
    const arr = []
    for (let x = 2.55; x <= 10.45; x += 0.22) arr.push({ position: [x, 3.45, -7.87], size: [0.075, 6.0, 0.1] })
    return arr
  }, [])

  const mullions = useMemo(
    () => [-10.5, -7.9, -5.25, -2.65, 2.65, 5.25, 7.9, 10.5].map((x) => ({ position: [x, 3.35, 8.02], size: [0.1, 6.5, 0.14] })),
    [],
  )

  const night = mode === 'night'

  return (
    <group>
      {/* ------------------------------ Luces ------------------------------- */}
      <hemisphereLight args={['#fff4e4', '#6a5947', 0.62]} />
      <ambientLight intensity={0.16} />
      <DirLight position={[7, 10, 9]} target={[-1, 1.2, -2]} color="#ffe9cf" intensity={2.3} size={13} far={45} />
      <directionalLight position={[-3, 5, 12]} color="#d9ecff" intensity={0.5} />
      <PointLight position={[-1.7, 4.4, -3.6]} color="#ffcf94" intensity={26} distance={13} />
      <PointLight position={[0, 4.4, -3.6]} color="#ffcf94" intensity={26} distance={13} />
      <PointLight position={[1.7, 4.4, -3.6]} color="#ffcf94" intensity={26} distance={13} />
      <PointLight position={[-5.9, 3.4, 2.6]} color="#ffd6a4" intensity={34} distance={14} />
      <PointLight position={[-4.6, 5.6, -6.2]} color="#d7ffe2" intensity={18} distance={11} />
      <PointLight position={[8.8, 3.6, 2.0]} color="#ffd6a4" intensity={20} distance={14} />

      {/* ------------------------------ Arquitectura ------------------------ */}
      <Box size={[23, 0.2, 16.8]} position={[0, -0.1, 0]} color="#ddd6c8" rough={0.18} metal={0.08} cast={false} />
      {/* alfombra de entrada en piedra oscura */}
      <Box size={[4.2, 0.02, 2.6]} position={[0, 0.012, 5.0]} color="#3a4a44" rough={0.3} cast={false} />
      <Box size={[3.6, 0.024, 2.0]} position={[0, 0.016, 5.0]} color="#48594f" rough={0.3} cast={false} />
      {/* muros */}
      <Box size={[22.8, 7.6, 0.3]} position={[0, 3.8, -8.15]} color="#e9e2d5" rough={0.9} />
      <Box size={[0.3, 7.6, 16.6]} position={[-11.15, 3.8, 0]} color="#e9e2d5" rough={0.9} />
      <Box size={[0.3, 7.6, 16.6]} position={[11.15, 3.8, 0]} color="#e5ded1" rough={0.9} />
      {/* techo + luces lineales */}
      <Box size={[23, 0.3, 16.8]} position={[0, 7.62, 0]} color="#f2eee5" rough={0.9} cast={false} />
      <Box size={[13, 0.06, 0.2]} position={[-1.5, 7.43, -4.8]} color="#fff3dd" emissive="#ffe1b2" emissiveIntensity={2.2} cast={false} />
      <Box size={[13, 0.06, 0.2]} position={[-1.5, 7.43, 0.4]} color="#fff3dd" emissive="#ffe1b2" emissiveIntensity={2.2} cast={false} />
      <Box size={[9, 0.06, 0.16]} position={[5.8, 7.43, 4.4]} color="#fff3dd" emissive="#ffe1b2" emissiveIntensity={2.0} cast={false} />
      <Torus args={[2.3, 0.055, 12, 48]} position={[0, 7.3, -3.5]} rotation={[Math.PI / 2, 0, 0]} color="#d8b26a" rough={0.3} metal={0.85} />

      {/* fachada acristalada frontal */}
      <Glass size={[21.6, 6.5, 0.06]} position={[0, 3.35, 8.08]} opacity={0.13} color="#d5efe9" />
      <InstancedBoxes items={mullions} color="#3a3630" rough={0.35} metal={0.6} />
      <Box size={[22.8, 0.8, 0.45]} position={[0, 7.0, 8.1]} color="#ece6da" rough={0.85} />
      <Box size={[0.4, 6.6, 0.45]} position={[-11.0, 3.3, 8.1]} color="#ece6da" rough={0.85} />
      <Box size={[0.4, 6.6, 0.45]} position={[11.0, 3.3, 8.1]} color="#ece6da" rough={0.85} />
      {/* puerta de acceso */}
      <Box size={[3.4, 0.14, 0.16]} position={[0, 3.05, 8.0]} color="#c9a35a" rough={0.3} metal={0.8} />
      <Box size={[0.14, 3.05, 0.16]} position={[-1.64, 1.52, 8.0]} color="#c9a35a" rough={0.3} metal={0.8} />
      <Box size={[0.14, 3.05, 0.16]} position={[1.64, 1.52, 8.0]} color="#c9a35a" rough={0.3} metal={0.8} />
      {[-0.2, 0.2].map((x) => (
        <Cyl key={x} args={[0.028, 0.028, 0.9, 8]} position={[x, 1.45, 7.94]} color="#d8b26a" rough={0.25} metal={0.9} />
      ))}

      {/* ------------------------------ Muro de fondo ----------------------- */}
      <GreenWall />
      {/* panel central con logo */}
      <Box size={[3.9, 4.4, 0.1]} position={[0.35, 4.3, -7.97]} color="#f2ede4" rough={0.55} />
      <Box size={[4.0, 0.06, 0.14]} position={[0.35, 6.52, -7.94]} color="#d8b26a" rough={0.3} metal={0.8} cast={false} />
      <Sign text="GREEN TOWER" sub="SANTA CRUZ · BOLIVIA" position={[0.35, 4.55, -7.9]} height={0.95} color="#143f30" subColor="#a8823c" weight={800} spacing={9} />
      <Torus args={[0.24, 0.035, 10, 32]} position={[0.35, 5.75, -7.88]} color="#2f8f6a" rough={0.4} metal={0.2} />
      <Cyl args={[0.035, 0.035, 0.52, 10]} position={[0.35, 5.75, -7.88]} rotation={[0, 0, 0.5]} color="#d8b26a" rough={0.3} metal={0.9} />
      {/* revestimiento de madera */}
      <Box size={[8.3, 6.3, 0.1]} position={[6.5, 3.5, -7.96]} color="#5c4330" rough={0.8} />
      <InstancedBoxes items={wallSlats} color="#a9794f" rough={0.72} />
      <Box size={[8.3, 0.06, 0.12]} position={[6.5, 6.58, -7.8]} color="#ffe9c4" emissive="#ffd49a" emissiveIntensity={1.8} cast={false} />
      {/* panel izquierdo con arte */}
      <Box size={[3.2, 5.8, 0.1]} position={[-9.1, 3.3, -7.97]} color="#dfd7c8" rough={0.6} />
      <ArtFrame position={[-9.1, 4.1, -7.9]} size={[1.7, 2.2]} seed={11} />

      {/* ------------------------------ Recepción --------------------------- */}
      <group>
        {/* credenza trasera */}
        <RBox size={[5.6, 0.82, 0.5]} radius={0.03} position={[0.35, 0.41, -7.5]} color="#d9cfbe" rough={0.6} />
        <Box size={[5.7, 0.05, 0.56]} position={[0.35, 0.845, -7.5]} color="#d8b26a" rough={0.3} metal={0.7} />
        <Plant position={[-1.6, 0.87, -7.5]} variant="snake" scale={0.5} pot="#f0ebe1" />
        <Cyl args={[0.07, 0.1, 0.3, 16]} position={[1.9, 1.02, -7.5]} color="#2f6f5a" rough={0.4} />
        <Sph radius={0.15} position={[1.9, 1.25, -7.5]} color="#e9e2d6" rough={0.5} flat />
        {/* mostrador */}
        <Box size={[5.2, 0.12, 1.0]} position={[0, 0.06, -3.7]} color="#2a2622" rough={0.6} />
        <RBox size={[5.4, 1.0, 0.92]} radius={0.03} position={[0, 0.56, -3.7]} color="#4a382a" rough={0.7} />
        <InstancedBoxes items={slats} color="#aa7c52" rough={0.7} />
        <RBox size={[5.75, 0.1, 1.22]} radius={0.03} position={[0, 1.11, -3.62]} color="#f5f1e9" rough={0.2} metal={0.05} />
        <Box size={[5.2, 0.03, 0.14]} position={[0, 0.028, -3.12]} color="#c9a35a" rough={0.3} metal={0.8} cast={false} />
        {/* equipo de recepción */}
        <TV position={[0.55, 1.52, -3.82]} rotation={[0, Math.PI, 0]} width={0.95} variant={2} />
        <Box size={[0.32, 0.14, 0.04]} position={[-1.5, 1.23, -3.42]} rotation={[-0.35, 0, 0]} color="#f2efe8" rough={0.5} />
        <Box size={[0.28, 0.035, 0.2]} position={[-1.45, 1.18, -3.3]} color="#1f4d3d" rough={0.7} />
        <Cyl args={[0.04, 0.055, 0.18, 16]} position={[2.1, 1.25, -3.45]} color="#e9e2d6" rough={0.35} />
        <Sph radius={0.1} position={[2.1, 1.44, -3.45]} color={GREENS[1]} flat />
        <Sph radius={0.06} position={[2.17, 1.34, -3.38]} color={GREENS[2]} flat />
        <Cyl args={[0.05, 0.05, 0.02, 16]} position={[-2.3, 1.17, -3.3]} color="#d8b26a" rough={0.25} metal={0.9} />
        {/* lámparas colgantes */}
        {[-1.7, 0, 1.7].map((x, i) => (
          <group key={x}>
            <Cyl args={[0.008, 0.008, 2.85 + i * 0.25, 6]} position={[x, 6.15 - i * 0.12, -3.7]} color="#2a2622" rough={0.5} cast={false} />
            <Sph radius={0.2} position={[x, 4.6 - i * 0.25, -3.7]} color="#fff1d8" emissive="#ffd59c" emissiveIntensity={1.8} rough={0.4} detail={2} cast={false} />
            <Cyl args={[0.07, 0.09, 0.1, 16]} position={[x, 4.86 - i * 0.25, -3.7]} color="#d8b26a" rough={0.3} metal={0.85} />
          </group>
        ))}
      </group>

      {/* ------------------------------ Elevadores -------------------------- */}
      <Box size={[0.1, 3.8, 6.9]} position={[10.98, 1.9, -2.2]} color="#c8b598" rough={0.35} />
      <Elevator z={-4.2} />
      <Elevator z={-2.2} />
      <Elevator z={-0.2} />
      <Box size={[0.06, 2.7, 0.16]} position={[10.94, 1.35, 1.0]} color="#d8b26a" rough={0.25} metal={0.9} />
      <Sph radius={0.045} position={[10.9, 1.45, 1.0]} color="#8ef2cf" emissive="#2fbf8f" emissiveIntensity={1.8} detail={1} cast={false} />
      <Box size={[0.04, 0.12, 0.05]} position={[10.9, 1.28, 1.0]} color="#2a2c2d" rough={0.4} metal={0.6} />

      {/* ------------------------------ Lounge ------------------------------ */}
      <Lounge />

      {/* ------------------------------ Escultura --------------------------- */}
      <group position={[-1.5, 0, -0.7]}>
        <RBox size={[0.95, 1.02, 0.95]} radius={0.04} position={[0, 0.51, 0]} color="#ece6dc" rough={0.35} />
        <Box size={[1.02, 0.05, 1.02]} position={[0, 0.03, 0]} color="#c9a35a" rough={0.3} metal={0.8} cast={false} />
        <Torus args={[0.36, 0.055, 16, 48]} position={[0, 1.75, 0]} rotation={[0.5, 0.4, 0.2]} color="#d8b26a" rough={0.2} metal={0.95} />
        <Torus args={[0.3, 0.045, 16, 48]} position={[0.08, 2.08, 0.05]} rotation={[1.2, 0.2, 0.9]} color="#2fbf8f" rough={0.25} metal={0.6} />
        <Sph radius={0.14} position={[-0.05, 1.95, 0.02]} color="#d8b26a" rough={0.15} metal={1} detail={2} />
      </group>

      {/* ------------------------------ Consola derecha --------------------- */}
      <Sideboard position={[10.45, 0, 4.4]} rotation={-Math.PI / 2} width={2.5} height={0.72} depth={0.46} color="#3b332c" top="#d8cdb9" />
      <ArtFrame position={[10.96, 3.1, 4.4]} rotation={[0, -Math.PI / 2, 0]} size={[1.7, 1.25]} seed={7} />
      <Plant position={[9.6, 0, 6.9]} variant="round" scale={1.25} pot="#efe9df" />
      <Plant position={[2.9, 0, 6.9]} variant="round" scale={1.1} pot="#262b29" />
      <Plant position={[-9.6, 0, 6.8]} variant="snake" scale={1.35} pot="#efe9df" />
      <Plant position={[8.9, 0, 0.8]} variant="snake" scale={1.2} pot="#2a2f2d" />

      {/* luz ambiental nocturna del lobby (más cálida) */}
      {night && <PointLight position={[0, 5.5, 5.5]} color="#ffd6a4" intensity={22} distance={18} />}
    </group>
  )
}
