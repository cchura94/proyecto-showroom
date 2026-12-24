import { useMemo } from 'react'
import { Box, RBox, Cyl, Sph, Torus, Glass, Sign, ArtFrame, TV, InstancedBoxes, DirLight, PointLight, Plant, CityBackdrop, Rug } from '../../three/kit'
import { Sofa, Armchair, CoffeeTable, DiningSet, Chair, Bed, Nightstand, FloorLamp, Pendant, Wardrobe, Sideboard, BarStool, Stool } from '../../three/furniture'

const KITCHEN = '#2f4a40'
const SLAT = '#9c7350'

function PendantGlobe({ position = [0, 2.6, 0], drop = 0.3, radius = 0.11, color = '#fff1d8' }) {
  return (
    <group position={position}>
      <Cyl args={[0.007, 0.007, drop, 6]} position={[0, drop / 2 + radius, 0]} color="#2a2622" rough={0.5} cast={false} />
      <Cyl args={[0.045, 0.06, 0.05, 14]} position={[0, radius + 0.01, 0]} color="#c9a35a" rough={0.3} metal={0.85} />
      <Sph radius={radius} position={[0, 0, 0]} color={color} emissive="#ffd49a" emissiveIntensity={1.7} rough={0.5} detail={2} cast={false} />
    </group>
  )
}

export default function Apartment({ mode = 'day' }) {
  const tvSlats = useMemo(() => {
    const arr = []
    for (let x = -5.82; x <= -0.8; x += 0.14) arr.push({ position: [x, 1.5, 1.11], size: [0.075, 2.9, 0.06] })
    return arr
  }, [])

  const floorPlanks = useMemo(
    () => Array.from({ length: 15 }, (_, i) => ({ position: [-5.6 + i * 0.8, 0.004, 0], size: [0.012, 0.004, 10] })),
    [],
  )

  const frontMullions = useMemo(
    () => [-5.7, -2.85, 0, 2.85, 5.7].map((x) => ({ position: [x, 1.37, 5.04], size: [0.08, 2.72, 0.12] })),
    [],
  )

  const railPosts = useMemo(
    () => [-6.18, -3.09, 0, 3.09, 6.18].map((x) => ({ position: [x, 0.6, 7.62], size: [0.05, 1.1, 0.06] })),
    [],
  )

  const grillBars = useMemo(
    () => Array.from({ length: 7 }, (_, i) => ({ position: [5.0, 0.965, 5.42 + i * 0.065], size: [0.78, 0.02, 0.02] })),
    [],
  )

  const balconyTiles = useMemo(
    () => Array.from({ length: 7 }, (_, i) => ({ position: [-5.4 + i * 1.8, 0.006, 6.42], size: [0.02, 0.006, 2.5] })),
    [],
  )

  const cabinetHandles = [-4.3, -3.5, -2.9, -2.2, -1.35, -0.55]

  return (
    <group>
      {/* ------------------------------ Luces ------------------------------- */}
      <hemisphereLight args={['#fff4e4', '#7a6b5c', 0.6]} />
      <ambientLight intensity={0.16} />
      <DirLight position={[3.5, 7.5, 12]} target={[-0.5, 0.8, -0.5]} color="#ffe8cb" intensity={2.5} size={9.5} far={40} />
      <directionalLight position={[-6, 5, 9]} color="#dcebff" intensity={0.5} />
      <PointLight position={[-5.35, 1.95, 4.45]} color="#ffd4a0" intensity={7} distance={7} />
      <PointLight position={[-2.35, 2.0, -2.45]} color="#ffd4a0" intensity={16} distance={9} />
      <PointLight position={[3.2, 2.1, 2.35]} color="#ffd4a0" intensity={15} distance={9} />
      <PointLight position={[4.35, 2.55, -4.3]} color="#ffd4a0" intensity={11} distance={8} />
      <PointLight position={[1.5, 2.55, -1.1]} color="#ffd4a0" intensity={6} distance={6} />
      <PointLight position={[1.5, 2.1, -4.0]} color="#fff0dd" intensity={7} distance={6} />

      {/* ------------------------------ Suelo y techo ----------------------- */}
      <Box size={[12.9, 0.2, 10.8]} position={[0, -0.1, 0]} color="#caa87d" rough={0.55} cast={false} />
      <InstancedBoxes items={floorPlanks} color="#b28f66" rough={0.6} cast={false} />
      <Box size={[12.9, 0.14, 10.8]} position={[0, 3.07, 0]} color="#f4f0e8" rough={0.95} cast={false} />

      {/* ------------------------------ Muros exteriores -------------------- */}
      <Box size={[12.8, 3.0, 0.16]} position={[0, 1.5, -5.08]} color="#ebe4d8" rough={0.92} />
      <Box size={[0.16, 3.0, 10.2]} position={[-6.08, 1.5, 0]} color="#ebe4d8" rough={0.92} />
      <Box size={[0.16, 3.0, 10.2]} position={[6.08, 1.5, 0]} color="#e8e1d5" rough={0.92} />
      <Box size={[0.16, 3.0, 0.2]} position={[-6.0, 1.5, 5.04]} color="#ebe4d8" rough={0.92} />
      <Box size={[0.16, 3.0, 0.2]} position={[6.0, 1.5, 5.04]} color="#ebe4d8" rough={0.92} />
      {/* ventanal */}
      <Box size={[12.8, 0.3, 0.28]} position={[0, 2.85, 5.02]} color="#ebe4d8" rough={0.92} />
      <Glass size={[11.5, 2.68, 0.05]} position={[0, 1.37, 5.03]} opacity={0.12} />
      <InstancedBoxes items={frontMullions} color="#2a2c2b" rough={0.35} metal={0.55} />
      <Box size={[11.7, 0.06, 0.14]} position={[0, 2.7, 5.03]} color="#2a2c2b" rough={0.35} metal={0.55} />
      <Box size={[11.7, 0.05, 0.16]} position={[0, 0.035, 5.03]} color="#2a2c2b" rough={0.35} metal={0.55} />
      {/* cortina lateral */}
      <Box size={[0.55, 2.72, 0.08]} position={[-5.42, 1.37, 4.9]} color="#f2ede2" rough={1} />
      <Box size={[0.4, 2.72, 0.08]} position={[5.5, 1.37, 4.9]} color="#f2ede2" rough={1} />

      {/* ------------------------------ Balcón ------------------------------ */}
      <Box size={[12.9, 0.2, 2.6]} position={[0, -0.06, 6.4]} color="#d2cabc" rough={0.8} />
      <InstancedBoxes items={balconyTiles} color="#c2b9a9" rough={0.8} cast={false} />
      <Glass size={[12.4, 1.05, 0.05]} position={[0, 0.6, 7.64]} opacity={0.2} />
      <Box size={[12.55, 0.05, 0.08]} position={[0, 1.14, 7.64]} color="#3a3c3b" rough={0.35} metal={0.6} />
      <InstancedBoxes items={railPosts} color="#3a3c3b" rough={0.35} metal={0.6} />
      <Glass size={[0.05, 1.05, 2.55]} position={[-6.2, 0.6, 6.42]} opacity={0.2} />
      <Glass size={[0.05, 1.05, 2.55]} position={[6.2, 0.6, 6.42]} opacity={0.2} />
      <Box size={[0.08, 0.05, 2.6]} position={[-6.2, 1.14, 6.42]} color="#3a3c3b" rough={0.35} metal={0.6} />
      <Box size={[0.08, 0.05, 2.6]} position={[6.2, 1.14, 6.42]} color="#3a3c3b" rough={0.35} metal={0.6} />
      {[[-6.2, 7.64], [6.2, 7.64]].map(([x, z]) => (
        <Box key={x} size={[0.05, 1.1, 0.06]} position={[x, 0.6, z]} color="#3a3c3b" rough={0.35} metal={0.6} />
      ))}
      {/* churrasquera */}
      <RBox size={[1.75, 0.86, 0.68]} radius={0.03} position={[5.0, 0.47, 5.64]} color="#453d36" rough={0.75} />
      <Box size={[1.82, 0.06, 0.74]} position={[5.0, 0.93, 5.64]} color="#d8d1c4" rough={0.4} />
      <Box size={[0.82, 0.03, 0.44]} position={[5.0, 0.965, 5.64]} color="#181a1c" rough={0.4} metal={0.7} />
      <InstancedBoxes items={grillBars} color="#c9ccd0" rough={0.3} metal={0.8} />
      <Box size={[0.06, 0.05, 0.4]} position={[4.62, 1.0, 5.64]} color="#d8b26a" rough={0.3} metal={0.8} />
      <Box size={[0.06, 0.05, 0.4]} position={[5.38, 1.0, 5.64]} color="#d8b26a" rough={0.3} metal={0.8} />
      <Box size={[1.5, 0.05, 0.05]} position={[5.0, 0.72, 5.29]} color="#d8b26a" rough={0.3} metal={0.8} />
      {/* mesa bistro + sillas */}
      <Cyl args={[0.42, 0.42, 0.045, 28]} position={[-4.55, 0.78, 6.35]} color="#eae4da" rough={0.35} />
      <Cyl args={[0.04, 0.04, 0.72, 10]} position={[-4.55, 0.4, 6.35]} color="#2a2c2b" rough={0.4} metal={0.5} />
      <Cyl args={[0.24, 0.28, 0.04, 20]} position={[-4.55, 0.06, 6.35]} color="#2a2c2b" rough={0.4} metal={0.5} />
      <Chair position={[-5.55, 0.04, 6.35]} rotation={Math.PI / 2} color="#c8b394" />
      <Chair position={[-3.55, 0.04, 6.35]} rotation={-Math.PI / 2} color="#c8b394" />
      <Cyl args={[0.03, 0.04, 0.1, 12]} position={[-4.55, 0.85, 6.3]} color="#2fbf8f" rough={0.3} />
      {/* sillón junto a la baranda */}
      <Armchair position={[-1.3, 0.04, 6.45]} rotation={0} color="#d6cdbd" accent="#2f6f5a" />
      <Armchair position={[0.1, 0.04, 6.45]} rotation={0} color="#d6cdbd" accent="#d8b26a" />
      <Cyl args={[0.2, 0.2, 0.04, 20]} position={[-0.6, 0.52, 7.05]} color="#dcd4c6" rough={0.4} />
      <Cyl args={[0.03, 0.03, 0.46, 8]} position={[-0.6, 0.28, 7.05]} color="#2a2c2b" rough={0.4} metal={0.5} />
      <Plant position={[-5.75, 0.04, 5.75]} variant="round" scale={0.8} pot="#e9e2d6" />
      <Plant position={[3.65, 0.04, 7.2]} variant="snake" scale={0.9} pot="#d9d2c5" />
      <Plant position={[-2.6, 0.04, 7.15]} variant="bush" scale={0.85} pot="#a9794f" />

      {/* ------------------------------ Muro TV / cocina -------------------- */}
      <Box size={[5.24, 3.0, 0.16]} position={[-3.3, 1.5, 1.0]} color="#4a3a2e" rough={0.75} />
      <InstancedBoxes items={tvSlats} color={SLAT} rough={0.7} />
      <Box size={[2.55, 1.5, 0.04]} position={[-3.2, 1.7, 1.155]} color="#131516" rough={0.4} />
      <TV position={[-3.2, 1.7, 1.2]} width={2.25} variant={0} />
      {/* mueble flotante */}
      <RBox size={[3.0, 0.34, 0.42]} radius={0.03} position={[-3.2, 0.42, 1.34]} color="#3a2f28" rough={0.6} />
      <Box size={[3.02, 0.03, 0.44]} position={[-3.2, 0.6, 1.34]} color="#b88d5c" rough={0.45} />
      <Plant position={[-4.35, 0.62, 1.34]} variant="snake" scale={0.38} pot="#e9e2d6" />
      <Box size={[0.3, 0.035, 0.2]} position={[-2.6, 0.635, 1.34]} color="#1f4d3d" rough={0.8} />
      <Box size={[0.26, 0.03, 0.18]} position={[-2.59, 0.665, 1.34]} color="#d8b26a" rough={0.8} />
      <Cyl args={[0.07, 0.07, 0.22, 16]} position={[-2.0, 0.73, 1.32]} color="#202325" rough={0.5} />
      <Cyl args={[0.07, 0.07, 0.22, 16]} position={[-1.82, 0.73, 1.32]} color="#202325" rough={0.5} />
      {/* pared de la cocina */}
      <Box size={[0.14, 3.0, 5.6]} position={[0.42, 1.5, -2.28]} color="#e9e2d6" rough={0.9} />

      {/* ------------------------------ Cocina ------------------------------ */}
      {/* refrigerador */}
      <RBox size={[0.95, 2.12, 0.72]} radius={0.03} position={[-5.3, 1.07, -4.58]} color="#b9bdc2" rough={0.28} metal={0.85} />
      <Box size={[0.9, 0.012, 0.02]} position={[-5.3, 0.8, -4.21]} color="#5a5f63" rough={0.4} metal={0.6} />
      <Box size={[0.03, 0.55, 0.04]} position={[-4.95, 1.45, -4.19]} color="#3a3d40" rough={0.3} metal={0.7} />
      <Box size={[0.03, 0.4, 0.04]} position={[-4.95, 0.6, -4.19]} color="#3a3d40" rough={0.3} metal={0.7} />
      {/* muebles bajos */}
      <Box size={[5.2, 0.1, 0.5]} position={[-2.22, 0.05, -4.72]} color="#161a19" rough={0.8} cast={false} />
      <RBox size={[5.2, 0.8, 0.62]} radius={0.02} position={[-2.22, 0.5, -4.68]} color={KITCHEN} rough={0.55} />
      {/* cubierta y salpicadero */}
      <Box size={[5.26, 0.055, 0.68]} position={[-2.22, 0.93, -4.65]} color="#f1ede5" rough={0.22} />
      <Box size={[5.14, 0.62, 0.03]} position={[-2.22, 1.27, -4.97]} color="#e7e1d6" rough={0.3} />
      {/* tiradores */}
      {cabinetHandles.map((x) => (
        <Box key={x} size={[0.4, 0.025, 0.035]} position={[x, 0.83, -4.35]} color="#d8b26a" rough={0.25} metal={0.9} />
      ))}
      {/* horno + cooktop */}
      <Box size={[0.74, 0.58, 0.025]} position={[-2.9, 0.5, -4.36]} color="#15181a" rough={0.25} metal={0.5} />
      <Box size={[0.62, 0.025, 0.04]} position={[-2.9, 0.72, -4.33]} color="#d8b26a" rough={0.25} metal={0.9} />
      <Box size={[0.74, 0.014, 0.46]} position={[-2.9, 0.965, -4.64]} color="#101214" rough={0.15} />
      {[-3.1, -2.7].map((x) =>
        [-4.76, -4.52].map((z) => (
          <Torus key={`${x}${z}`} args={[0.08, 0.008, 6, 20]} position={[x, 0.975, z]} rotation={[Math.PI / 2, 0, 0]} color="#3d4246" metal={0.6} cast={false} />
        )),
      )}
      {/* fregadero */}
      <Box size={[0.58, 0.014, 0.4]} position={[-1.15, 0.962, -4.64]} color="#9aa1a3" rough={0.3} metal={0.8} />
      <Cyl args={[0.018, 0.018, 0.34, 10]} position={[-1.15, 1.12, -4.88]} color="#d8b26a" rough={0.25} metal={0.9} />
      <Cyl args={[0.018, 0.018, 0.24, 10]} position={[-1.15, 1.29, -4.78]} rotation={[Math.PI / 2, 0, 0]} color="#d8b26a" rough={0.25} metal={0.9} />
      {/* muebles altos + luz LED */}
      <RBox size={[3.5, 0.72, 0.36]} radius={0.02} position={[-3.05, 1.98, -4.8]} color="#3d5a4e" rough={0.55} />
      {[-4.2, -3.05, -1.9].map((x) => (
        <Box key={x} size={[0.028, 0.72, 0.02]} position={[x, 1.98, -4.615]} color="#22352d" rough={0.7} />
      ))}
      <Box size={[3.42, 0.03, 0.05]} position={[-3.05, 1.6, -4.68]} color="#ffe6bd" emissive="#ffd9a0" emissiveIntensity={2.2} cast={false} />
      {/* repisa abierta */}
      <Box size={[1.15, 0.04, 0.24]} position={[-0.52, 1.72, -4.85]} color="#a9794f" rough={0.6} />
      {[-0.9, -0.68, -0.44].map((x, i) => (
        <Cyl key={x} args={[0.055, 0.055, 0.16 + i * 0.03, 14]} position={[x, 1.82 + i * 0.015, -4.85]} color={['#e9dfcd', '#c9a35a', '#e9dfcd'][i]} rough={0.5} />
      ))}
      <Plant position={[-0.2, 1.74, -4.85]} variant="snake" scale={0.3} pot="#f0ebe1" />
      {/* isla */}
      <RBox size={[3.2, 0.86, 0.92]} radius={0.02} position={[-2.35, 0.47, -2.45]} color={KITCHEN} rough={0.55} />
      <Box size={[3.32, 0.06, 1.1]} position={[-2.35, 0.92, -2.45]} color="#f1ede5" rough={0.22} />
      {[-3.98, -0.72].map((x) => (
        <Box key={x} size={[0.06, 0.9, 1.1]} position={[x, 0.46, -2.45]} color="#f1ede5" rough={0.22} />
      ))}
      {/* frente de la isla con listones */}
      {Array.from({ length: 22 }, (_, i) => (
        <Box key={i} size={[0.07, 0.84, 0.05]} position={[-3.86 + i * 0.143, 0.47, -1.985]} color={SLAT} rough={0.7} />
      ))}
      <Box size={[0.5, 0.014, 0.34]} position={[-1.4, 0.955, -2.45]} color="#9aa1a3" rough={0.3} metal={0.8} />
      <Cyl args={[0.018, 0.018, 0.3, 10]} position={[-1.4, 1.09, -2.7]} color="#d8b26a" rough={0.25} metal={0.9} />
      <Cyl args={[0.018, 0.018, 0.2, 10]} position={[-1.4, 1.24, -2.61]} rotation={[Math.PI / 2, 0, 0]} color="#d8b26a" rough={0.25} metal={0.9} />
      <Cyl args={[0.17, 0.12, 0.07, 24]} position={[-3.2, 0.99, -2.45]} color="#1f4d3d" rough={0.3} />
      {[-3.26, -3.16, -3.2].map((x, i) => (
        <Sph key={x} radius={0.055} position={[x, 1.055, -2.45 + (i - 1) * 0.05]} color="#f1c94a" rough={0.6} flat />
      ))}
      <Box size={[0.36, 0.025, 0.24]} position={[-2.2, 0.965, -2.4]} rotation={[0, 0.2, 0]} color="#b88d5c" rough={0.7} />
      <Plant position={[-2.15, 0.98, -2.45]} variant="snake" scale={0.34} pot="#e9e2d6" />
      {/* banquetas */}
      <BarStool position={[-3.2, 0, -1.6]} rotation={Math.PI} />
      <BarStool position={[-2.35, 0, -1.6]} rotation={Math.PI} />
      <BarStool position={[-1.5, 0, -1.6]} rotation={Math.PI} />
      <Pendant position={[-3.2, 2.15, -2.45]} drop={0.62} radius={0.16} color="#e7d2a8" />
      <Pendant position={[-2.35, 2.05, -2.45]} drop={0.7} radius={0.16} color="#e7d2a8" />
      <Pendant position={[-1.5, 2.15, -2.45]} drop={0.62} radius={0.16} color="#e7d2a8" />

      {/* ------------------------------ Sala -------------------------------- */}
      <Rug position={[-3.2, 0.012, 3.05]} size={[3.9, 2.9]} color="#d8cfc0" accent="#c9bfad" />
      <Sofa position={[-3.2, 0, 4.28]} rotation={Math.PI} color="#c7bfb0" seats={3} accent={['#2f6f5a', '#d8b26a']} />
      <CoffeeTable position={[-3.2, 0, 2.95]} radius={0.55} top="#eee8de" base="#b88d5c" />
      <Armchair position={[-0.55, 0, 3.25]} rotation={-Math.PI / 2} color="#b9ad9a" accent="#d8b26a" />
      <FloorLamp position={[-5.35, 0, 4.45]} height={1.72} />
      <Plant position={[-5.4, 0, 1.6]} variant="round" scale={1.08} />
      <Stool position={[-1.45, 0, 2.1]} height={0.4} radius={0.3} seat="#c9a06c" leg="#3a2c20" footrest="#b88d5c" />

      {/* ------------------------------ Comedor ----------------------------- */}
      <DiningSet position={[3.2, 0, 2.35]} rotation={0} size={[2.1, 1.0]} top="#e8e0d2" base="#3a332d" chairColor="#c8b394" chairs={6} />
      <Rug position={[3.2, 0.011, 2.35]} size={[3.3, 2.3]} color="#cfc6b5" accent="#bdb29e" />
      <Pendant position={[2.6, 2.1, 2.35]} drop={0.72} radius={0.13} color="#f3e3c8" />
      <Pendant position={[3.2, 2.0, 2.35]} drop={0.8} radius={0.13} color="#f3e3c8" />
      <Pendant position={[3.8, 2.1, 2.35]} drop={0.72} radius={0.13} color="#f3e3c8" />
      <Sideboard position={[5.74, 0, 3.3]} rotation={-Math.PI / 2} width={1.8} height={0.7} depth={0.42} color="#3b332c" top="#d8cdb9" />
      <ArtFrame position={[5.98, 1.95, 3.3]} rotation={[0, -Math.PI / 2, 0]} size={[1.25, 0.9]} seed={31} />
      {/* puerta de ingreso (detalle) */}
      <Box size={[0.06, 2.35, 1.0]} position={[5.98, 1.175, 0.85]} color="#7a5a3e" rough={0.6} />
      <Box size={[0.07, 0.06, 1.1]} position={[5.97, 2.38, 0.85]} color="#3a2f28" rough={0.6} />
      <Box size={[0.075, 0.05, 0.25]} position={[5.93, 1.1, 1.22]} color="#d8b26a" rough={0.25} metal={0.9} />

      {/* ------------------------------ Bloque de dormitorios -------------- */}
      {/* muro frontal z=0.45 con dos vanos */}
      <Box size={[0.82, 3.0, 0.14]} position={[0.76, 1.5, 0.45]} color="#e9e3d8" rough={0.92} />
      <Box size={[1.3, 3.0, 0.14]} position={[2.8, 1.5, 0.45]} color="#e9e3d8" rough={0.92} />
      <Box size={[1.45, 3.0, 0.14]} position={[5.275, 1.5, 0.45]} color="#e9e3d8" rough={0.92} />
      {/* marcos de puertas */}
      {[
        { x: 1.15, w: 1.0 },
        { x: 3.45, w: 1.1 },
      ].map((d) => (
        <group key={d.x}>
          <Box size={[0.07, 2.3, 0.2]} position={[d.x, 1.15, 0.45]} color="#8a6a4c" rough={0.6} />
          <Box size={[0.07, 2.3, 0.2]} position={[d.x + d.w, 1.15, 0.45]} color="#8a6a4c" rough={0.6} />
          <Box size={[d.w + 0.07, 0.08, 0.2]} position={[d.x + d.w / 2, 2.3, 0.45]} color="#8a6a4c" rough={0.6} />
        </group>
      ))}
      {/* hojas abiertas hacia el interior */}
      <Box size={[0.045, 2.2, 0.95]} position={[1.2, 1.1, -0.02]} color="#8a6a4c" rough={0.6} />
      <Cyl args={[0.02, 0.02, 0.14, 8]} position={[1.24, 1.05, -0.4]} rotation={[0, 0, Math.PI / 2]} color="#d8b26a" rough={0.25} metal={0.9} />
      <Box size={[0.045, 2.2, 1.05]} position={[4.61, 1.1, -0.06]} color="#8a6a4c" rough={0.6} />
      <Cyl args={[0.02, 0.02, 0.14, 8]} position={[4.65, 1.05, -0.46]} rotation={[0, 0, Math.PI / 2]} color="#d8b26a" rough={0.25} metal={0.9} />
      {/* muro x=2.7 (baño/dorm2 | master) con vano a baño */}
      <Box size={[0.14, 3.0, 0.4]} position={[2.7, 1.5, -4.85]} color="#e9e3d8" rough={0.92} />
      <Box size={[0.14, 3.0, 4.1]} position={[2.7, 1.5, -1.6]} color="#e9e3d8" rough={0.92} />
      <Box size={[0.2, 2.2, 0.06]} position={[2.7, 1.1, -4.65]} color="#8a6a4c" rough={0.6} />
      <Box size={[0.2, 2.2, 0.06]} position={[2.7, 1.1, -3.65]} color="#8a6a4c" rough={0.6} />
      {/* muro z=-2.4 (baño | dorm 2) */}
      <Box size={[2.34, 3.0, 0.14]} position={[1.6, 1.5, -2.4]} color="#e9e3d8" rough={0.92} />

      {/* ------------------------------ Suite principal --------------------- */}
      <Rug position={[4.35, 0.012, -3.2]} size={[2.9, 2.8]} color="#d5ccbb" accent="#c2b7a2" />
      <Bed position={[4.35, 0, -3.8]} width={1.9} length={2.1} duvet="#f3efe6" frame="#d3c6b0" headboard="#b6a58c" throwColor="#2f6f5a" pillowAccent="#d8b26a" />
      <Box size={[1.4, 0.4, 0.5]} position={[4.35, 0.2, -2.22]} color="#b6a58c" rough={0.9} />
      <RBox size={[1.42, 0.12, 0.52]} radius={0.05} position={[4.35, 0.46, -2.22]} color="#e9e2d6" rough={0.95} />
      <Nightstand position={[3.03, 0, -4.58]} />
      <Nightstand position={[5.67, 0, -4.58]} />
      <ArtFrame position={[4.35, 2.05, -4.99]} size={[1.55, 1.0]} seed={41} frameColor="#b08a5c" />
      <Wardrobe position={[5.62, 0, -0.9]} rotation={-Math.PI / 2} size={[1.85, 2.7, 0.6]} color="#d6cab6" />
      <Plant position={[5.62, 0, -2.45]} variant="round" scale={0.62} pot="#efe9df" />
      {/* espejo de cuerpo entero */}
      <Box size={[0.04, 1.75, 0.66]} position={[2.82, 1.05, -1.45]} color="#cfdfe2" rough={0.05} metal={1} />
      <Box size={[0.05, 1.83, 0.74]} position={[2.795, 1.05, -1.45]} color="#c9a35a" rough={0.35} metal={0.7} />
      {/* lámparas de techo */}
      <PendantGlobe position={[3.03, 2.72, -4.58]} drop={0.1} radius={0.1} />
      <PendantGlobe position={[5.67, 2.72, -4.58]} drop={0.1} radius={0.1} />

      {/* ------------------------------ Dormitorio 2 ------------------------ */}
      <Rug position={[1.3, 0.012, -1.15]} size={[1.6, 1.7]} color="#d8cfbf" accent="#c7bca8" />
      <Bed position={[1.28, 0, -1.38]} width={1.4} length={1.92} duvet="#e9e4d8" frame="#c9b99f" headboard="#a9967c" throwColor="#c9a35a" pillowAccent="#2f6f5a" />
      <Box size={[1.25, 0.04, 0.22]} position={[1.28, 1.82, -2.2]} color="#a9794f" rough={0.6} />
      {[0.95, 1.07, 1.18].map((x, i) => (
        <Box key={x} size={[0.035, 0.2 - i * 0.02, 0.16]} position={[x, 1.95 - i * 0.01, -2.2]} color={['#2f6f5a', '#d8b26a', '#e9e2d6'][i]} rough={0.8} />
      ))}
      <Plant position={[1.72, 1.84, -2.2]} variant="snake" scale={0.3} pot="#efe9df" />
      <ArtFrame position={[1.28, 2.25, -2.31]} size={[0.95, 0.5]} seed={51} frameColor="#a9794f" />
      <Plant position={[2.36, 0, -0.45]} variant="round" scale={0.55} pot="#efe9df" />
      <PendantGlobe position={[1.5, 2.72, -1.1]} drop={0.12} radius={0.12} />

      {/* ------------------------------ Baño principal ---------------------- */}
      <Box size={[2.25, 0.02, 2.56]} position={[1.55, 0.012, -3.73]} color="#b9b3a7" rough={0.35} cast={false} />
      <Box size={[2.25, 2.5, 0.04]} position={[1.55, 1.25, -4.96]} color="#d7d1c5" rough={0.45} />
      <Box size={[0.04, 2.5, 2.5]} position={[0.52, 1.25, -3.73]} color="#d7d1c5" rough={0.45} />
      {/* vanity + lavamanos + espejo */}
      <RBox size={[1.55, 0.48, 0.5]} radius={0.02} position={[1.5, 0.56, -4.68]} color="#56443a" rough={0.55} />
      <Box size={[1.6, 0.06, 0.55]} position={[1.5, 0.83, -4.66]} color="#f2eee6" rough={0.22} />
      <Cyl args={[0.2, 0.14, 0.1, 24]} position={[1.3, 0.9, -4.65]} color="#ffffff" rough={0.25} />
      <Box size={[0.5, 0.012, 0.3]} position={[1.3, 0.955, -4.66]} color="#cdd6da" rough={0.15} metal={0.5} />
      <Cyl args={[0.018, 0.018, 0.22, 10]} position={[1.3, 1.05, -4.86]} color="#d8b26a" rough={0.25} metal={0.9} />
      <Cyl args={[0.018, 0.018, 0.14, 10]} position={[1.3, 1.16, -4.8]} rotation={[Math.PI / 2, 0, 0]} color="#d8b26a" rough={0.25} metal={0.9} />
      <Cyl args={[0.09, 0.09, 0.025, 16]} position={[1.3, 0.97, -4.66]} color="#8f9699" rough={0.3} metal={0.8} />
      <Box size={[1.45, 0.95, 0.03]} position={[1.5, 1.65, -4.92]} color="#d6e5e8" rough={0.06} metal={1} />
      <Box size={[1.53, 0.045, 0.06]} position={[1.5, 2.15, -4.88]} color="#fff1da" emissive="#ffe0b0" emissiveIntensity={1.8} cast={false} />
      <Box size={[1.3, 0.03, 0.3]} position={[1.5, 0.86, -4.66]} color="#e9e2d6" rough={0.6} cast={false} />
      <Plant position={[2.05, 0.865, -4.76]} variant="snake" scale={0.3} pot="#efe9df" />
      <Cyl args={[0.035, 0.045, 0.16, 14]} position={[1.72, 0.95, -4.62]} color="#2f6f5a" rough={0.4} />
      {/* ducha */}
      <Glass size={[0.04, 2.0, 1.02]} position={[1.4, 1.05, -2.98]} opacity={0.22} />
      <Glass size={[0.86, 2.0, 0.04]} position={[0.96, 1.05, -2.48]} opacity={0.22} />
      <Box size={[0.04, 2.02, 0.04]} position={[1.4, 1.05, -2.48]} color="#c9a35a" rough={0.3} metal={0.8} />
      <Box size={[0.04, 2.02, 0.04]} position={[1.4, 1.05, -3.48]} color="#c9a35a" rough={0.3} metal={0.8} />
      <Cyl args={[0.02, 0.02, 0.34, 10]} position={[0.74, 2.16, -3.2]} color="#d8b26a" rough={0.25} metal={0.9} />
      <Cyl args={[0.13, 0.13, 0.03, 22]} position={[0.93, 2.14, -3.2]} rotation={[0, 0, Math.PI / 2]} color="#d8b26a" rough={0.25} metal={0.9} />
      <Cyl args={[0.02, 0.02, 1.1, 8]} position={[0.62, 1.2, -3.2]} color="#d8b26a" rough={0.25} metal={0.9} />
      <Box size={[0.12, 0.02, 0.12]} position={[0.72, 0.03, -3.25]} color="#3a3d40" rough={0.4} metal={0.6} />
      {/* inodoro */}
      <RBox size={[0.17, 0.5, 0.42]} radius={0.04} position={[2.48, 0.55, -3.02]} color="#f7f4ee" rough={0.35} />
      <RBox size={[0.42, 0.36, 0.36]} radius={0.14} position={[2.16, 0.3, -3.02]} color="#f7f4ee" rough={0.35} />
      <RBox size={[0.44, 0.05, 0.38]} radius={0.12} position={[2.16, 0.5, -3.02]} color="#ffffff" rough={0.35} />
      {/* toalla */}
      <Cyl args={[0.015, 0.015, 0.6, 8]} position={[0.58, 1.45, -3.95]} color="#d8b26a" rough={0.25} metal={0.9} />
      <Box size={[0.05, 0.5, 0.3]} position={[0.62, 1.2, -3.95]} color="#f3efe6" rough={1} />
      <Box size={[0.055, 0.05, 0.32]} position={[0.625, 1.3, -3.95]} color="#2f6f5a" rough={1} />

      {/* ------------------------------ Ciudad de fondo --------------------- */}
      <CityBackdrop
        position={[0, 0, 5.4]}
        rotation={[0, Math.PI, 0]}
        mode={mode}
        seed={9}
        count={24}
        spread={90}
        zNear={17}
        zFar={55}
        baseY={-12}
        topMin={-8}
        topMax={15}
        ground="#93a6ab"
        buildingColor="#8ea3ab"
        lit={0.4}
      />

      {/* etiqueta de ambiente dentro de la cocina (marca de marca) */}
      <Sign text="GREEN TOWER" position={[0.3, 2.4, -4.9]} height={0.22} color="#c9a35a" weight={800} spacing={9} opacity={0.85} />
    </group>
  )
}
