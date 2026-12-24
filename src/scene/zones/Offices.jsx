import { useMemo } from 'react'
import { Box, RBox, Cyl, Sph, Glass, Sign, ArtFrame, TV, InstancedBoxes, DirLight, PointLight, Plant, CityBackdrop, Rug } from '../../three/kit'
import { OfficeChair, Pendant, PhoneBooth, Sideboard } from '../../three/furniture'

const DESK_X = [-4.1, -2.9, -1.7]
const DESK_Z = [-2.45, 0.55]

function Workstation({ x, z, variant }) {
  const colors = ['#34423c', '#2e3936', '#3d4a45']
  return (
    <group>
      {/* monitor */}
      <Cyl args={[0.09, 0.1, 0.015, 16]} position={[x, 0.788, z - 0.24]} color="#1a1c1e" rough={0.4} metal={0.5} />
      <Box size={[0.03, 0.2, 0.03]} position={[x, 0.88, z - 0.24]} color="#1a1c1e" rough={0.4} metal={0.5} />
      <TV position={[x, 1.09, z - 0.21]} rotation={[0.05, 0, 0]} width={0.64} variant={variant} />
      {/* teclado, mouse, taza */}
      <Box size={[0.38, 0.015, 0.13]} position={[x, 0.786, z + 0.14]} color="#e8e4dc" rough={0.55} />
      <RBox size={[0.065, 0.025, 0.11]} radius={0.012} position={[x + 0.3, 0.79, z + 0.14]} color="#f2efe9" rough={0.5} />
      <Cyl args={[0.038, 0.042, 0.09, 14]} position={[x - 0.32, 0.82, z + 0.12]} color={variant % 2 ? '#d8b26a' : '#2fbf8f'} rough={0.4} />
      {/* cuaderno y lápiz */}
      <RBox size={[0.24, 0.018, 0.3]} radius={0.01} position={[x - 0.02, 0.79, z - 0.08]} rotation={[0, variant % 2 ? 0.18 : -0.14, 0]} color={variant % 2 ? '#f1ece2' : '#2a4439'} rough={0.8} />
      {variant === 1 && (
        <>
          <Cyl args={[0.035, 0.035, 0.02, 14]} position={[x + 0.36, 0.79, z - 0.24]} color="#c9a35a" rough={0.3} metal={0.8} />
          <Cyl args={[0.008, 0.008, 0.3, 8]} position={[x + 0.36, 0.94, z - 0.24]} color="#c9a35a" rough={0.3} metal={0.8} />
          <Cyl args={[0.035, 0.06, 0.09, 16]} position={[x + 0.36, 1.1, z - 0.24]} color="#fff1da" emissive="#ffd9a0" emissiveIntensity={1.4} rough={0.8} />
        </>
      )}
      {variant === 2 && <Plant position={[x - 0.36, 0.78, z - 0.24]} variant="bush" scale={0.2} pot="#efe9df" />}
      {/* silla: la persona mira hacia -Z */}
      <OfficeChair position={[x, 0, z + 0.86]} rotation={Math.PI} color={colors[variant % 3]} accent={variant % 2 ? '#d8b26a' : '#2fbf8f'} />
    </group>
  )
}

export default function Offices({ mode = 'day' }) {
  const evenTiles = useMemo(() => {
    const arr = []
    for (let i = 0; i < 16; i++) {
      for (let j = 0; j < 12; j++) {
        if ((i + j) % 2 === 0) arr.push({ position: [-7.35 + i * 0.98, 0.006, -5.05 + j * 0.92], size: [0.94, 0.008, 0.88] })
      }
    }
    return arr
  }, [])

  const oddTiles = useMemo(() => {
    const arr = []
    for (let i = 0; i < 16; i++) {
      for (let j = 0; j < 12; j++) {
        if ((i + j) % 2 === 1) arr.push({ position: [-7.35 + i * 0.98, 0.006, -5.05 + j * 0.92], size: [0.94, 0.008, 0.88] })
      }
    }
    return arr
  }, [])

  const cloudSlats = useMemo(
    () => Array.from({ length: 21 }, (_, i) => ({ position: [-5.0 + i * 0.2, 3.18, -0.85], size: [0.075, 0.12, 4.8] })),
    [],
  )
  const windowMullions = useMemo(
    () => [-5.3, -2.65, 0, 2.65, 5.3].map((z) => ({ position: [-8.0, 1.45, z], size: [0.1, 2.9, 0.09] })),
    [],
  )
  const partitionSlats = useMemo(
    () => Array.from({ length: 16 }, (_, i) => ({ position: [-7.42 + i * 0.163, 1.25, 2.235], size: [0.075, 2.46, 0.06] })),
    [],
  )
  const counterSlats = useMemo(
    () => Array.from({ length: 15 }, (_, i) => ({ position: [-7.18 + i * 0.147, 0.5, 3.485], size: [0.07, 0.88, 0.05] })),
    [],
  )
  const roomPosts = useMemo(() => {
    const arr = [
      [2.5, -5.3], [2.5, -3.25], [2.5, -1.2], [3.8, -1.2], [5.1, -1.2], [6.4, -1.2], [7.7, -1.2],
    ]
    return arr.map(([x, z]) => ({ position: [x, 1.46, z], size: [0.06, 2.92, 0.06] }))
  }, [])

  const meetingChairs = [
    { p: [4.08, 0, -4.0], r: Math.PI / 2 },
    { p: [4.08, 0, -3.15], r: Math.PI / 2 },
    { p: [4.08, 0, -2.3], r: Math.PI / 2 },
    { p: [6.12, 0, -4.0], r: -Math.PI / 2 },
    { p: [6.12, 0, -3.15], r: -Math.PI / 2 },
    { p: [6.12, 0, -2.3], r: -Math.PI / 2 },
    { p: [4.84, 0, -1.52], r: Math.PI },
    { p: [5.36, 0, -1.52], r: Math.PI },
  ]

  return (
    <group>
      {/* ------------------------------ Luces ------------------------------- */}
      <hemisphereLight args={['#fff4e6', '#5e564d', 0.63]} />
      <ambientLight intensity={0.15} />
      <DirLight position={[-13, 8.5, 5]} target={[0, 1, 0]} color="#e8f2ff" intensity={2.4} size={11} far={48} />
      <directionalLight position={[5, 6, 6]} color="#ffe9cf" intensity={0.55} />
      <PointLight position={[-2.9, 2.45, -2.2]} color="#ffd6a0" intensity={17} distance={10} />
      <PointLight position={[-2.9, 2.45, 0.8]} color="#ffd6a0" intensity={17} distance={10} />
      <PointLight position={[5.1, 2.45, -3.15]} color="#ffd6a0" intensity={16} distance={9} />
      <PointLight position={[-6.15, 2.3, 3.1]} color="#ffd6a0" intensity={12} distance={8} />
      <PointLight position={[6.45, 2.2, 1.85]} color="#bff5e4" intensity={6} distance={6} />
      <PointLight position={[-3.7, 2.0, -4.6]} color="#ffd9a8" intensity={10} distance={8} />

      {/* ------------------------------ Suelo, techo y muros ---------------- */}
      <Box size={[16.5, 0.2, 11.5]} position={[0, -0.1, 0]} color="#46514d" rough={1} cast={false} />
      <InstancedBoxes items={evenTiles} color="#55625d" rough={1} cast={false} />
      <InstancedBoxes items={oddTiles} color="#4b5853" rough={1} cast={false} />
      <Box size={[16.8, 0.14, 11.8]} position={[0, 3.47, 0]} color="#ece7dd" rough={0.95} cast={false} />
      {/* nube acústica de madera sobre el open space */}
      <InstancedBoxes items={cloudSlats} color="#a9794f" rough={0.75} cast={false} />
      <Box size={[4.5, 0.09, 0.1]} position={[-3.0, 3.25, -3.2]} color="#6b4f37" rough={0.75} cast={false} />
      <Box size={[4.5, 0.09, 0.1]} position={[-3.0, 3.25, 1.5]} color="#6b4f37" rough={0.75} cast={false} />
      {/* tiras LED lineales */}
      <Box size={[5.2, 0.05, 0.14]} position={[-5.3, 3.38, 4.3]} color="#fff3dd" emissive="#ffe1b2" emissiveIntensity={2.1} cast={false} />
      <Box size={[4.6, 0.05, 0.14]} position={[1.2, 3.38, 4.3]} color="#fff3dd" emissive="#ffe1b2" emissiveIntensity={2.1} cast={false} />
      <Box size={[4.6, 0.05, 0.14]} position={[1.2, 3.38, -0.6]} color="#fff3dd" emissive="#ffe1b2" emissiveIntensity={2.1} cast={false} />
      <Box size={[4.6, 0.05, 0.14]} position={[1.2, 3.38, -3.9]} color="#fff3dd" emissive="#ffe1b2" emissiveIntensity={2.1} cast={false} />

      {/* muro de fondo */}
      <Box size={[16.5, 3.4, 0.16]} position={[0, 1.7, -5.66]} color="#e7e1d6" rough={0.9} />
      {/* muro derecho */}
      <Box size={[0.16, 3.4, 11.5]} position={[8.08, 1.7, 0]} color="#e7e1d6" rough={0.9} />
      {/* muro frontal con puerta de ingreso */}
      <Box size={[16.5, 3.4, 0.16]} position={[0, 1.7, 5.58]} color="#e7e1d6" rough={0.9} />
      <Box size={[1.25, 2.34, 0.07]} position={[-6.15, 1.17, 5.48]} color="#8a6a4c" rough={0.6} />
      <Box size={[1.38, 0.08, 0.1]} position={[-6.15, 2.38, 5.47]} color="#2a2622" rough={0.5} />
      <Box size={[0.08, 2.38, 0.1]} position={[-6.8, 1.19, 5.47]} color="#2a2622" rough={0.5} />
      <Box size={[0.08, 2.38, 0.1]} position={[-5.5, 1.19, 5.47]} color="#2a2622" rough={0.5} />
      <Box size={[0.03, 0.44, 0.05]} position={[-5.68, 1.1, 5.43]} color="#d8b26a" rough={0.25} metal={0.9} />
      {/* ventanal izquierdo */}
      <Glass size={[0.05, 2.9, 11.2]} position={[-8.02, 1.46, 0]} opacity={0.12} />
      <InstancedBoxes items={windowMullions} color="#1e2426" rough={0.35} metal={0.55} />
      <Box size={[0.24, 0.5, 11.5]} position={[-8.04, 3.12, 0]} color="#e7e1d6" rough={0.9} />
      <Box size={[0.24, 0.1, 11.5]} position={[-8.04, 0.05, 0]} color="#c9c0b0" rough={0.7} />

      {/* ------------------------------ Muro de marca (fondo) -------------- */}
      <Box size={[8.1, 2.5, 0.08]} position={[-3.75, 1.68, -5.55]} color="#2a4439" rough={0.9} />
      <Sign text="WORKSPACE" sub="OFICINAS FLEXIBLES · GREEN TOWER" position={[-3.75, 2.5, -5.49]} height={0.3} color="#8ef2cf" subColor="#f4efe4" weight={800} spacing={10} />
      <ArtFrame position={[-6.5, 1.62, -5.49]} size={[1.2, 0.95]} seed={141} frameColor="#b08a5c" />
      <ArtFrame position={[-3.75, 1.62, -5.49]} size={[1.2, 0.95]} seed={142} frameColor="#b08a5c" />
      <ArtFrame position={[-1.0, 1.62, -5.49]} size={[1.2, 0.95]} seed={143} frameColor="#b08a5c" />
      {/* credenza baja bajo el muro de marca */}
      <RBox size={[7.5, 0.72, 0.46]} radius={0.03} position={[-3.75, 0.36, -5.3]} color="#3b332c" rough={0.65} />
      <Box size={[7.6, 0.04, 0.5]} position={[-3.75, 0.74, -5.3]} color="#d8cdb9" rough={0.4} />
      {[-6.6, -4.6, -2.6, -0.9].map((x) => (
        <Box key={x} size={[0.03, 0.54, 0.02]} position={[x, 0.38, -5.06]} color="#d8b26a" rough={0.3} metal={0.8} />
      ))}
      <Plant position={[-6.9, 0.76, -5.3]} variant="bush" scale={0.55} pot="#efe9df" />
      <Plant position={[-5.5, 0.76, -5.3]} variant="snake" scale={0.45} pot="#2a2f2d" />
      {[0, 1, 2, 3].map((i) => (
        <Box key={i} size={[0.05, 0.24 + (i % 2) * 0.05, 0.18]} position={[-4.15 + i * 0.075, 0.88 + (i % 2) * 0.02, -5.3]} color={['#2f8f78', '#d8b26a', '#f1ece2', '#1f4d3d'][i]} rough={0.85} />
      ))}
      <Cyl args={[0.09, 0.07, 0.24, 18]} position={[-2.3, 0.88, -5.3]} color="#d8b26a" rough={0.3} metal={0.6} />
      <Sph radius={0.11} position={[-2.3, 1.06, -5.3]} color="#e9e2d6" flat />
      <Plant position={[-1.15, 0.76, -5.3]} variant="round" scale={0.3} pot="#efe9df" />

      {/* ------------------------------ Open space ------------------------- */}
      {DESK_Z.map((z, row) => (
        <group key={z}>
          {/* pantalla acústica trasera */}
          <Box size={[3.8, 0.6, 0.05]} position={[-2.9, 1.05, z - 0.45]} color="#3f5a50" rough={0.95} />
          <Box size={[3.82, 0.035, 0.07]} position={[-2.9, 1.36, z - 0.45]} color="#c9a35a" rough={0.3} metal={0.8} cast={false} />
          {/* cubierta */}
          <RBox size={[3.8, 0.055, 0.84]} radius={0.02} position={[-2.9, 0.75, z]} color="#d9c2a0" rough={0.5} />
          {[-4.55, -2.9, -1.25].map((x) => (
            <RBox key={x} size={[0.07, 0.72, 0.66]} radius={0.02} position={[x, 0.36, z]} color="#26282a" rough={0.5} />
          ))}
          <Box size={[3.2, 0.05, 0.14]} position={[-2.9, 0.62, z - 0.1]} color="#1e2022" rough={0.4} metal={0.4} />
          <Box size={[0.02, 0.1, 0.36]} position={[-1.35, 0.8, z + 0.05]} color="#2fbf8f" emissive="#2fbf8f" emissiveIntensity={0.7} rough={0.4} cast={false} />
          {DESK_X.map((x, i) => (
            <Workstation key={x} x={x} z={z} variant={(row + i) % 3} />
          ))}
        </group>
      ))}
      <Pendant position={[-3.6, 2.45, -2.45]} drop={1.6} radius={0.2} color="#f3e3c8" />
      <Pendant position={[-2.2, 2.45, 0.55]} drop={1.6} radius={0.2} color="#f3e3c8" />

      {/* ------------------------------ Recepción -------------------------- */}
      {/* muro divisorio con listones */}
      <Box size={[2.6, 2.5, 0.14]} position={[-6.2, 1.25, 2.15]} color="#2a2f2d" rough={0.85} />
      <InstancedBoxes items={partitionSlats} color="#a9794f" rough={0.72} />
      <Box size={[2.66, 0.07, 0.2]} position={[-6.2, 2.52, 2.15]} color="#d8b26a" rough={0.3} metal={0.45} />
      <Box size={[2.3, 0.98, 0.06]} position={[-6.2, 1.72, 2.285]} color="#22382f" rough={0.85} />
      <Sign text="WORKSPACE" sub="GREEN TOWER" position={[-6.2, 1.82, 2.33]} height={0.34} color="#f4efe4" subColor="#8ef2cf" weight={800} spacing={9} />
      {/* mostrador */}
      <Rug position={[-6.15, 0.014, 4.05]} size={[3.0, 1.1]} color="#3a4642" accent="#46534e" />
      <RBox size={[2.24, 0.98, 0.14]} radius={0.02} position={[-6.15, 0.5, 3.38]} color="#2f4a40" rough={0.55} />
      <InstancedBoxes items={counterSlats} color="#a9794f" rough={0.72} />
      <RBox size={[2.42, 0.07, 0.84]} radius={0.025} position={[-6.15, 1.03, 3.12]} color="#f1ede5" rough={0.22} />
      {[-7.33, -4.97].map((x) => (
        <Box key={x} size={[0.07, 0.99, 0.82]} position={[x, 0.5, 3.12]} color="#f1ede5" rough={0.3} />
      ))}
      <Box size={[2.3, 0.035, 0.03]} position={[-6.15, 0.07, 3.47]} color="#d8b26a" rough={0.3} metal={0.8} cast={false} />
      {/* mueble bajo trasero */}
      <RBox size={[2.1, 0.74, 0.34]} radius={0.02} position={[-6.15, 0.37, 2.42]} color="#3b332c" rough={0.65} />
      <Box size={[2.16, 0.035, 0.38]} position={[-6.15, 0.76, 2.42]} color="#d8cdb9" rough={0.4} />
      {/* equipo de recepción */}
      <OfficeChair position={[-6.15, 0, 2.88]} rotation={0} color="#2e3936" accent="#2fbf8f" />
      <Cyl args={[0.09, 0.1, 0.015, 16]} position={[-6.55, 1.08, 3.14]} color="#1a1c1e" rough={0.4} metal={0.5} />
      <Box size={[0.03, 0.2, 0.03]} position={[-6.55, 1.17, 3.14]} color="#1a1c1e" rough={0.4} metal={0.5} />
      <TV position={[-6.55, 1.38, 3.12]} rotation={[0.05, Math.PI, 0]} width={0.6} variant={2} />
      <Box size={[0.36, 0.015, 0.12]} position={[-6.55, 1.075, 3.3]} color="#e8e4dc" rough={0.55} />
      <RBox size={[0.065, 0.025, 0.11]} radius={0.012} position={[-6.18, 1.08, 3.3]} color="#f2efe9" rough={0.5} />
      {/* detalles sobre el mostrador */}
      <Cyl args={[0.065, 0.05, 0.03, 20]} position={[-5.55, 1.085, 3.38]} color="#d8b26a" rough={0.25} metal={0.9} />
      <Sph radius={0.03} position={[-5.55, 1.12, 3.38]} color="#fff1d0" emissive="#ffd9a0" emissiveIntensity={1.2} cast={false} />
      <Plant position={[-5.08, 1.065, 3.1]} variant="bush" scale={0.34} pot="#efe9df" />
      <RBox size={[0.3, 0.02, 0.22]} radius={0.01} position={[-6.95, 1.075, 3.32]} rotation={[0, 0.2, 0]} color="#2fbf8f" rough={0.6} />
      <RBox size={[0.28, 0.016, 0.2]} radius={0.01} position={[-6.96, 1.094, 3.31]} rotation={[0, 0.08, 0]} color="#f4efe4" rough={0.7} />
      <Pendant position={[-6.65, 2.38, 3.15]} drop={1.74} radius={0.17} color="#f3e3c8" />
      <Pendant position={[-5.65, 2.38, 3.15]} drop={1.74} radius={0.17} color="#f3e3c8" />

      {/* ------------------------------ Sala de reuniones ------------------ */}
      <Box size={[5.2, 0.02, 4.1]} position={[5.1, 0.014, -3.25]} color="#3c4a45" rough={1} cast={false} />
      <Glass size={[0.05, 2.85, 4.1]} position={[2.5, 1.44, -3.25]} opacity={0.15} />
      <Glass size={[5.2, 2.85, 0.05]} position={[5.1, 1.44, -1.2]} opacity={0.15} />
      <InstancedBoxes items={roomPosts} color="#22282a" rough={0.35} metal={0.5} />
      <Box size={[0.06, 0.06, 4.16]} position={[2.5, 2.9, -3.25]} color="#22282a" rough={0.35} metal={0.5} />
      <Box size={[5.26, 0.06, 0.06]} position={[5.1, 2.9, -1.2]} color="#22282a" rough={0.35} metal={0.5} />
      <Box size={[0.05, 0.04, 4.16]} position={[2.5, 0.03, -3.25]} color="#22282a" rough={0.35} metal={0.5} />
      <Box size={[5.26, 0.04, 0.05]} position={[5.1, 0.03, -1.2]} color="#22282a" rough={0.35} metal={0.5} />
      {/* puerta de vidrio */}
      <Box size={[0.025, 0.44, 0.05]} position={[3.5, 1.08, -1.15]} color="#d8b26a" rough={0.25} metal={0.9} />
      <Box size={[0.8, 0.04, 0.06]} position={[3.35, 2.42, -1.15]} color="#d8b26a" rough={0.3} metal={0.8} />
      <Sign text="SALA DE REUNIONES" position={[5.1, 3.15, -1.2]} height={0.2} color="#2f4a40" weight={800} spacing={8} />
      {/* mesa de reuniones */}
      <RBox size={[1.2, 0.06, 2.5]} radius={0.4} position={[5.1, 0.74, -3.15]} color="#e8e0d3" rough={0.4} />
      <Cyl args={[0.16, 0.26, 0.7, 20]} position={[5.1, 0.37, -3.9]} color="#23282a" rough={0.4} metal={0.45} />
      <Cyl args={[0.16, 0.26, 0.7, 20]} position={[5.1, 0.37, -2.4]} color="#23282a" rough={0.4} metal={0.45} />
      <Cyl args={[0.24, 0.24, 0.03, 20]} position={[5.1, 0.015, -3.9]} color="#23282a" rough={0.4} metal={0.45} />
      <Cyl args={[0.24, 0.24, 0.03, 20]} position={[5.1, 0.015, -2.4]} color="#23282a" rough={0.4} metal={0.45} />
      <Box size={[0.26, 0.015, 0.36]} position={[5.1, 0.78, -3.15]} color="#2a4439" rough={0.7} />
      <Cyl args={[0.06, 0.09, 0.2, 18]} position={[5.1, 0.88, -3.55]} color="#2fbf8f" rough={0.4} />
      <Sph radius={0.1} position={[5.1, 1.04, -3.55]} color="#e9e2d6" flat />
      <Cyl args={[0.11, 0.08, 0.05, 20]} position={[5.1, 0.795, -2.75]} color="#f1ece2" rough={0.4} />
      <Cyl args={[0.035, 0.03, 0.09, 12]} position={[5.1, 0.86, -2.75]} color="#d8b26a" rough={0.4} />
      <Cyl args={[0.05, 0.05, 0.05, 14]} position={[4.9, 0.795, -3.0]} color="#fff3da" emissive="#ffd9a0" emissiveIntensity={2.0} cast={false} />
      {meetingChairs.map((c, i) => (
        <OfficeChair key={i} position={c.p} rotation={c.r} color={i < 6 ? '#3d4a45' : '#34423c'} accent={i % 2 ? '#d8b26a' : '#2fbf8f'} />
      ))}
      <TV position={[7.9, 1.72, -3.15]} rotation={[0, -Math.PI / 2, 0]} width={1.9} variant={1} />
      <Sideboard position={[5.1, 0, -5.28]} rotation={0} width={2.3} height={0.62} depth={0.4} color="#3b332c" top="#d8cdb9" />
      <ArtFrame position={[5.1, 2.1, -5.49]} size={[1.6, 1.0]} seed={112} frameColor="#b08a5c" />
      <Pendant position={[5.1, 2.3, -3.8]} drop={1.9} radius={0.18} color="#f3e3c8" />
      <Pendant position={[5.1, 2.3, -2.5]} drop={1.9} radius={0.18} color="#f3e3c8" />

      {/* ------------------------------ Cabinas ---------------------------- */}
      <PhoneBooth position={[5.75, 0, 1.85]} color="#8b6a48" free />
      <PhoneBooth position={[7.05, 0, 1.85]} color="#7c5c3e" free={false} />
      <Sign text="CALL BOOTHS" position={[6.4, 2.48, 2.38]} height={0.14} color="#2f4a40" weight={800} spacing={8} />

      {/* ------------------------------ Pared frontal y detalles ----------- */}
      <Sideboard position={[0.7, 0, 5.3]} rotation={Math.PI} width={2.0} height={0.7} depth={0.42} color="#3b332c" top="#d8cdb9" />
      <ArtFrame position={[0.7, 2.08, 5.49]} rotation={[0, Math.PI, 0]} size={[1.6, 1.05]} seed={131} frameColor="#b08a5c" />
      <ArtFrame position={[7.9, 2.1, 0.15]} rotation={[0, -Math.PI / 2, 0]} size={[0.95, 1.15]} seed={101} frameColor="#1c1a17" />
      <Plant position={[-3.85, 0, 4.72]} variant="round" scale={1.05} pot="#2a2f2d" />
      <Plant position={[3.15, 0, 4.85]} variant="round" scale={1.1} pot="#e9e2d6" />
      <Plant position={[1.85, 0, -4.95]} variant="round" scale={0.95} pot="#2a2f2d" />
      <Plant position={[7.5, 0, 0.45]} variant="snake" scale={1.1} pot="#e9e2d6" />
      <Plant position={[-7.55, 0, -0.6]} variant="snake" scale={1.3} pot="#e9e2d6" />
      <Plant position={[2.05, 0, -0.6]} variant="round" scale={0.85} pot="#efe9df" />

      {/* ------------------------------ Skyline ---------------------------- */}
      <CityBackdrop
        position={[-8.2, 0, 0]}
        rotation={[0, Math.PI / 2, 0]}
        mode={mode}
        seed={29}
        count={24}
        spread={100}
        zNear={15}
        zFar={52}
        baseY={-15}
        topMin={-7}
        topMax={18}
        ground="#8aa0a8"
        buildingColor="#879ca5"
        lit={0.42}
      />
    </group>
  )
}
