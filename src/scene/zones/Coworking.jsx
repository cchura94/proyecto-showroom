import { useMemo } from 'react'
import { Box, RBox, Cyl, Sph, Torus, Glass, Sign, ArtFrame, TV, InstancedBoxes, DirLight, PointLight, Plant, CityBackdrop, Rug } from '../../three/kit'
import { Sofa, Armchair, CoffeeTable, OfficeChair, FloorLamp, Pendant, Sideboard, PhoneBooth, Stool } from '../../three/furniture'

function BookRow({ x, y, z = -5.34, colors, heights = [0.26, 0.3, 0.24, 0.28] }) {
  let cx = x
  return colors.map((c, i) => {
    const bw = 0.045 + (i % 2) * 0.012
    const bh = heights[i % heights.length]
    const el = <Box key={i} size={[bw, bh, 0.2]} position={[cx + bw / 2, y + bh / 2, z]} color={c} rough={0.85} />
    cx += bw + 0.012
    return el
  })
}

function Workstation({ x, side, variant }) {
  const near = side === -1
  const monZ = near ? -1.12 : -1.88
  const monRot = near ? [0.05, Math.PI, 0] : [0.05, 0, 0]
  const kbZ = near ? -1.84 : -1.16
  const mugZ = near ? -1.72 : -1.28
  return (
    <group>
      <Cyl args={[0.09, 0.1, 0.015, 16]} position={[x, 0.778, monZ]} color="#1a1c1e" rough={0.4} metal={0.5} />
      <Box size={[0.03, 0.2, 0.03]} position={[x, 0.87, monZ]} color="#1a1c1e" rough={0.4} metal={0.5} />
      <TV position={[x, 1.07, monZ + (near ? -0.03 : 0.03)]} rotation={monRot} width={0.64} variant={variant} />
      <Box size={[0.38, 0.015, 0.13]} position={[x, 0.78, kbZ]} color="#e8e4dc" rough={0.55} />
      <RBox size={[0.065, 0.025, 0.11]} radius={0.012} position={[x + 0.3, 0.785, kbZ]} color="#f2efe9" rough={0.5} />
      <Cyl args={[0.038, 0.042, 0.09, 14]} position={[x - 0.32, 0.815, mugZ]} color={variant % 2 ? '#d8b26a' : '#2fbf8f'} rough={0.4} />
      <OfficeChair position={[x, 0, near ? -2.6 : -0.38]} rotation={near ? 0 : Math.PI} color={variant % 2 ? '#34423c' : '#2e3936'} accent={variant % 2 ? '#d8b26a' : '#2fbf8f'} />
    </group>
  )
}

export default function Coworking({ mode = 'day' }) {
  const tiles = useMemo(() => {
    const arr = []
    for (let i = 0; i < 12; i++) {
      for (let j = 0; j < 10; j++) {
        if ((i + j) % 2 === 0) arr.push({ position: [-7.55 + i * 1.37, 0.006, -5.05 + j * 1.05], size: [1.3, 0.008, 0.98] })
      }
    }
    return arr
  }, [])

  const cloudSlats = useMemo(() => Array.from({ length: 35 }, (_, i) => ({ position: [-4.6 + i * 0.2, 3.25, -1.5], size: [0.075, 0.12, 2.4] })), [])
  const mullions = useMemo(() => [-5.3, -2.65, 0, 2.65, 5.3].map((z) => ({ position: [-8.0, 1.4, z], size: [0.1, 2.8, 0.08] })), [])
  const posts = useMemo(
    () => [[2.6, 0.7], [2.6, 2.95], [2.6, 5.2], [4.0, 0.7], [5.28, 0.7], [6.7, 0.7], [7.98, 0.7]].map(([x, z]) => [x, z]),
    [],
  )

  const deskX = [-3.2, -1.2, 0.8]
  const meetingChairs = [
    { p: [4.4, 0, 2.4], r: Math.PI / 2 },
    { p: [4.4, 0, 3.5], r: Math.PI / 2 },
    { p: [6.1, 0, 2.4], r: -Math.PI / 2 },
    { p: [6.1, 0, 3.5], r: -Math.PI / 2 },
    { p: [5.25, 0, 1.55], r: 0 },
    { p: [5.25, 0, 4.35], r: Math.PI },
  ]

  return (
    <group>
      {/* ------------------------------ Luces ------------------------------- */}
      <hemisphereLight args={['#fff4e6', '#5e564d', 0.62]} />
      <ambientLight intensity={0.15} />
      <DirLight position={[-13, 8.5, 5]} target={[0, 1, 0]} color="#e8f2ff" intensity={2.4} size={11} far={48} />
      <directionalLight position={[5, 6, 6]} color="#ffe9cf" intensity={0.55} />
      <PointLight position={[-2.7, 2.25, -1.5]} color="#ffd6a0" intensity={17} distance={10} />
      <PointLight position={[0.3, 2.25, -1.5]} color="#ffd6a0" intensity={17} distance={10} />
      <PointLight position={[5.25, 2.2, 2.95]} color="#ffd6a0" intensity={16} distance={9} />
      <PointLight position={[-7.3, 1.95, 4.8]} color="#ffd6a0" intensity={9} distance={8} />
      <PointLight position={[-1.8, 2.5, -4.5]} color="#ffd9a8" intensity={10} distance={8} />
      <PointLight position={[6.2, 2.2, -4.2]} color="#bff5e4" intensity={6} distance={6} />

      {/* ------------------------------ Suelo, techo y muros ---------------- */}
      <Box size={[16.5, 0.2, 11.5]} position={[0, -0.1, 0]} color="#4b5753" rough={1} cast={false} />
      <InstancedBoxes items={tiles} color="#56635e" rough={1} cast={false} />
      <Box size={[16.8, 0.14, 11.8]} position={[0, 3.66, 0]} color="#ece7dd" rough={0.95} cast={false} />
      {[-3.2, 0.2, 3.4].map((z) => (
        <Box key={z} size={[10, 0.05, 0.16]} position={[-1.0, 3.57, z]} color="#fff3dd" emissive="#ffe1b2" emissiveIntensity={2.1} cast={false} />
      ))}
      <InstancedBoxes items={cloudSlats} color="#a9794f" rough={0.75} cast={false} />
      <Box size={[7.1, 0.08, 0.1]} position={[-1.2, 3.32, -2.72]} color="#6b4f37" rough={0.75} cast={false} />
      <Box size={[7.1, 0.08, 0.1]} position={[-1.2, 3.32, -0.28]} color="#6b4f37" rough={0.75} cast={false} />
      {/* muro de fondo verde oscuro */}
      <Box size={[16.5, 3.6, 0.16]} position={[0, 1.8, -5.66]} color="#2a4439" rough={0.9} />
      {/* muro derecho y frontal */}
      <Box size={[0.16, 3.6, 11.5]} position={[8.08, 1.8, 0]} color="#e7e1d6" rough={0.9} />
      <Box size={[16.5, 3.6, 0.16]} position={[0, 1.8, 5.58]} color="#e7e1d6" rough={0.9} />
      {/* ventanal izquierdo */}
      <Glass size={[0.05, 2.7, 11.2]} position={[-8.02, 1.42, 0]} opacity={0.12} />
      <InstancedBoxes items={mullions} color="#1e2426" rough={0.35} metal={0.55} />
      <Box size={[0.24, 0.85, 11.5]} position={[-8.04, 3.2, 0]} color="#e7e1d6" rough={0.9} />
      <Box size={[0.24, 0.1, 11.5]} position={[-8.04, 0.05, 0]} color="#c9c0b0" rough={0.7} />

      {/* ------------------------------ Hot desks --------------------------- */}
      <RBox size={[6.0, 0.06, 1.5]} radius={0.03} position={[-1.2, 0.74, -1.5]} color="#d7bf9d" rough={0.55} />
      {[-4.05, -0.75, 1.65].map((x) => (
        <RBox key={x} size={[0.08, 0.71, 1.3]} radius={0.02} position={[x, 0.365, -1.5]} color="#262725" rough={0.5} />
      ))}
      <Box size={[5.2, 0.025, 0.12]} position={[-1.2, 0.782, -1.5]} color="#1e2022" rough={0.4} metal={0.4} />
      {deskX.map((x, i) => (
        <Workstation key={`n${x}`} x={x} side={-1} variant={i} />
      ))}
      {deskX.map((x, i) => (
        <Workstation key={`f${x}`} x={x} side={1} variant={i + 1} />
      ))}
      <Pendant position={[-2.7, 2.35, -1.5]} drop={1.05} radius={0.24} color="#f3e3c8" />
      <Pendant position={[0.3, 2.35, -1.5]} drop={1.05} radius={0.24} color="#f3e3c8" />

      {/* ------------------------------ Estantería + rótulo --------------- */}
      <Box size={[5.6, 2.6, 0.08]} position={[-1.8, 1.55, -5.54]} color="#3a2f28" rough={0.75} />
      <Sign text="CO-WORKING" position={[-1.8, 2.98, -5.5]} height={0.44} color="#8ef2cf" weight={800} spacing={12} />
      {[0.95, 1.4, 1.85, 2.3].map((y) => (
        <Box key={y} size={[5.0, 0.05, 0.34]} position={[-1.8, y, -5.34]} color="#a9794f" rough={0.65} />
      ))}
      {[-4.3, -1.8, 0.7].map((x) => (
        <Box key={x} size={[0.05, 1.4, 0.34]} position={[x, 1.62, -5.34]} color="#a9794f" rough={0.65} />
      ))}
      <BookRow x={-4.08} y={0.975} colors={['#2f8f78', '#d8b26a', '#f1ece2', '#1f4d3d', '#c46a4a', '#2f8f78']} />
      <RBox size={[0.5, 0.36, 0.3]} radius={0.03} position={[-2.6, 1.16, -5.34]} color="#c9b79a" rough={0.85} />
      <Plant position={[0.12, 0.975, -5.34]} variant="snake" scale={0.4} pot="#efe9df" />
      <BookRow x={-4.15} y={1.425} colors={['#d8b26a', '#1f4d3d', '#f1ece2', '#2f8f78', '#b88d5c']} heights={[0.3, 0.24, 0.28, 0.26]} />
      <Cyl args={[0.07, 0.1, 0.26, 18]} position={[-1.25, 1.565, -5.34]} color="#e9e2d6" rough={0.4} />
      <Sph radius={0.15} position={[-1.25, 1.78, -5.34]} scale={[1, 1.1, 1]} color="#4f9a63" flat />
      <BookRow x={0.0} y={1.425} colors={['#1f4d3d', '#f1ece2', '#d8b26a']} heights={[0.24, 0.28, 0.22]} />
      <Torus args={[0.13, 0.035, 12, 32]} position={[-3.85, 2.0, -5.34]} rotation={[0.3, 0.4, 0]} color="#d8b26a" rough={0.25} metal={0.9} />
      <BookRow x={-2.9} y={1.875} colors={['#2f8f78', '#f1ece2', '#1f4d3d', '#d8b26a', '#c46a4a']} heights={[0.24, 0.3, 0.26]} />
      <Plant position={[-0.5, 1.875, -5.34]} variant="round" scale={0.29} pot="#efe9df" />
      <RBox size={[0.44, 0.2, 0.24]} radius={0.03} position={[-3.7, 2.425, -5.34]} color="#2a4439" rough={0.8} />
      <RBox size={[0.4, 0.18, 0.22]} radius={0.03} position={[-3.72, 2.575, -5.34]} color="#e9e2d6" rough={0.85} />
      <Cyl args={[0.07, 0.07, 0.3, 16]} position={[-2.3, 2.475, -5.34]} color="#d8b26a" rough={0.35} metal={0.4} />
      <Cyl args={[0.055, 0.055, 0.24, 16]} position={[-2.1, 2.445, -5.34]} color="#f1ece2" rough={0.5} />
      <Plant position={[0.1, 2.325, -5.34]} variant="bush" scale={0.42} pot="#b58a60" />

      {/* ------------------------------ Cabinas ----------------------------- */}
      <PhoneBooth position={[5.4, 0, -4.92]} color="#8b6a48" free />
      <PhoneBooth position={[6.85, 0, -4.92]} color="#7c5c3e" free={false} />

      {/* ------------------------------ Sala de reuniones ------------------- */}
      <Box size={[5.3, 0.02, 4.45]} position={[5.3, 0.012, 2.95]} color="#3a4642" rough={1} cast={false} />
      <Glass size={[0.05, 2.72, 4.5]} position={[2.6, 1.38, 2.95]} opacity={0.15} />
      <Glass size={[5.35, 2.72, 0.05]} position={[5.28, 1.38, 0.7]} opacity={0.15} />
      {posts.map(([x, z], i) => (
        <Box key={i} size={[0.06, 2.78, 0.06]} position={[x, 1.39, z]} color="#22282a" rough={0.35} metal={0.5} />
      ))}
      <Box size={[0.06, 0.06, 4.56]} position={[2.6, 2.78, 2.95]} color="#22282a" rough={0.35} metal={0.5} />
      <Box size={[5.44, 0.06, 0.06]} position={[5.28, 2.78, 0.7]} color="#22282a" rough={0.35} metal={0.5} />
      <Box size={[0.05, 0.04, 4.56]} position={[2.6, 0.03, 2.95]} color="#22282a" rough={0.35} metal={0.5} />
      <Box size={[5.44, 0.04, 0.05]} position={[5.28, 0.03, 0.7]} color="#22282a" rough={0.35} metal={0.5} />
      <Cyl args={[0.02, 0.02, 0.5, 8]} position={[2.53, 1.1, 3.55]} color="#d8b26a" rough={0.25} metal={0.9} />
      <Sign text="SALA DE REUNIONES" position={[2.635, 2.48, 3.2]} rotation={[0, Math.PI / 2, 0]} height={0.16} color="#f4efe4" weight={700} spacing={7} />
      <Rug position={[5.25, 0.022, 2.95]} size={[3.2, 3.6]} color="#4c5854" accent="#43504b" />
      {/* mesa ovalada */}
      <RBox size={[1.1, 0.06, 2.3]} radius={0.5} position={[5.25, 0.74, 2.95]} color="#e8e0d3" rough={0.4} />
      <Cyl args={[0.16, 0.24, 0.7, 20]} position={[5.25, 0.36, 2.3]} color="#23282a" rough={0.4} metal={0.45} />
      <Cyl args={[0.16, 0.24, 0.7, 20]} position={[5.25, 0.36, 3.6]} color="#23282a" rough={0.4} metal={0.45} />
      <Cyl args={[0.22, 0.22, 0.03, 20]} position={[5.25, 0.015, 2.3]} color="#23282a" rough={0.4} metal={0.45} />
      <Cyl args={[0.22, 0.22, 0.03, 20]} position={[5.25, 0.015, 3.6]} color="#23282a" rough={0.4} metal={0.45} />
      <Cyl args={[0.07, 0.1, 0.22, 18]} position={[5.25, 0.88, 2.95]} color="#2fbf8f" rough={0.4} />
      <Sph radius={0.11} position={[5.25, 1.06, 2.95]} color="#e9e2d6" flat />
      <RBox size={[0.36, 0.02, 0.24]} radius={0.01} position={[5.0, 0.782, 2.55]} color="#f1ece2" rough={0.6} />
      {meetingChairs.map((c, i) => (
        <OfficeChair key={i} position={c.p} rotation={c.r} color="#3d4a45" accent="#d8b26a" />
      ))}
      <TV position={[7.93, 1.72, 2.95]} rotation={[0, -Math.PI / 2, 0]} width={1.65} variant={1} />
      <Pendant position={[5.25, 2.22, 2.45]} drop={1.22} radius={0.15} color="#f3e3c8" />
      <Pendant position={[5.25, 2.22, 3.45]} drop={1.22} radius={0.15} color="#f3e3c8" />

      {/* ------------------------------ Lounge ------------------------------ */}
      <Rug position={[-4.3, 0.012, 3.45]} size={[4.6, 3.0]} color="#d6cdbc" accent="#c2b7a4" />
      <Sofa position={[-4.3, 0, 4.92]} rotation={Math.PI} color="#b6ac9c" seats={3} accent={['#d8b26a', '#2f6f5a']} />
      <Armchair position={[-6.85, 0, 3.05]} rotation={Math.PI / 2} color="#c2b6a2" accent="#2f6f5a" />
      <CoffeeTable position={[-4.35, 0, 3.2]} radius={0.6} top="#efe9df" base="#b88d5c" />
      <Stool position={[-2.25, 0, 3.95]} height={0.4} radius={0.32} seat="#c9a06c" leg="#3a2c20" footrest="#b88d5c" />
      <FloorLamp position={[-7.3, 0, 4.8]} height={1.75} />
      <Plant position={[-7.35, 0, 1.4]} variant="round" scale={1.05} pot="#e9e2d6" />

      {/* ------------------------------ Pared frontal ----------------------- */}
      <Box size={[1.1, 2.3, 0.06]} position={[-1.3, 1.15, 5.49]} color="#8a6a4c" rough={0.6} />
      <Box size={[1.2, 0.07, 0.08]} position={[-1.3, 2.33, 5.48]} color="#3a2f28" rough={0.6} />
      <Box size={[0.03, 0.42, 0.05]} position={[-0.88, 1.12, 5.44]} color="#d8b26a" rough={0.25} metal={0.9} />
      <ArtFrame position={[0.9, 2.05, 5.49]} rotation={[0, Math.PI, 0]} size={[1.5, 1.05]} seed={71} />
      <Sideboard position={[0.9, 0, 5.3]} rotation={Math.PI} width={1.8} height={0.7} depth={0.4} color="#3b332c" top="#d8cdb9" />
      <Plant position={[2.05, 0, 5.05]} variant="round" scale={0.95} pot="#2a2f2d" />
      <Plant position={[2.15, 0, -5.08]} variant="snake" scale={1.1} pot="#efe9df" />
      <Plant position={[-7.3, 0, -4.8]} variant="round" scale={1.2} pot="#2a2f2d" />

      {/* ------------------------------ Skyline ----------------------------- */}
      <CityBackdrop
        position={[-8.2, 0, 0]}
        rotation={[0, Math.PI / 2, 0]}
        mode={mode}
        seed={23}
        count={24}
        spread={100}
        zNear={15}
        zFar={52}
        baseY={-15}
        topMin={-7}
        topMax={18}
        ground="#8aa0a8"
        buildingColor="#879ca5"
        lit={0.4}
      />
    </group>
  )
}
