import { useMemo } from 'react'
import { Box, RBox, Cyl, Sph, Torus, Glass, Sign, InstancedBoxes, DirLight, PointLight, Plant, CityBackdrop } from '../../three/kit'
import { Lounger, Umbrella, Daybed, BarStool, Pendant } from '../../three/furniture'

const SLAT = '#9c7350'
const BOTTLES = ['#2fbf8f', '#d8b26a', '#e9e2d6', '#c46a4a', '#3f7fb0', '#8a5a9c', '#f1c94a']

export default function Pool({ mode = 'day' }) {
  const night = mode === 'night'

  const barSlats = useMemo(() => {
    const arr = []
    for (let z = -3.82; z <= 1.02; z += 0.13) arr.push({ position: [9.86, 0.53, z], size: [0.06, 1.0, 0.07] })
    return arr
  }, [])

  const pergolaSlats = useMemo(() => Array.from({ length: 14 }, (_, i) => ({ position: [3.2 + i * 0.43, 3.14, 4.5], size: [0.1, 0.14, 5.0] })), [])
  const barPergolaSlats = useMemo(() => Array.from({ length: 6 }, (_, i) => ({ position: [10.95, 3.16, -4.1 + i * 0.92], size: [2.1, 0.1, 0.1] })), [])
  const barStringLights = useMemo(() => Array.from({ length: 6 }, (_, i) => ({ position: [3.4 + i * 1.04, 2.72, 2.3], size: [0.09, 0.09, 0.09] })), [])

  const bottles = useMemo(() => {
    const arr = []
    const shelves = [1.58, 1.98, 2.38]
    shelves.forEach((y, s) => {
      for (let i = 0; i < 11; i++) {
        const h = 0.24 + ((i + s) % 3) * 0.05
        arr.push({ position: [11.67, y + h / 2, -3.65 + i * 0.44], h, c: BOTTLES[(i * 3 + s * 2) % BOTTLES.length] })
      }
    })
    return arr
  }, [])

  const waterColor = night ? '#1479a6' : '#25a3cc'
  const waterEmissive = night ? '#2aa7d6' : '#0c6f93'
  const waterIntensity = night ? 1.15 : 0.22
  const jacuzziGlow = night ? 1.2 : 0.22

  return (
    <group>
      {/* ------------------------------ Luces ------------------------------- */}
      {night ? (
        <>
          <hemisphereLight args={['#2a3f6e', '#0c131c', 0.7]} />
          <ambientLight intensity={0.12} />
          <DirLight position={[-14, 22, 12]} target={[-1, 0, -1]} color="#a3b9ff" intensity={0.65} size={20} far={90} />
          <PointLight position={[-3, 0.9, -3.2]} color="#3fd0ff" intensity={75} distance={18} />
          <PointLight position={[-10.2, 1.1, -3.4]} color="#3fd0ff" intensity={26} distance={9} />
          <PointLight position={[9.9, 2.4, -1.4]} color="#ffc98a" intensity={42} distance={13} />
          <PointLight position={[6.0, 2.7, 4.4]} color="#ffc98a" intensity={26} distance={11} />
        </>
      ) : (
        <>
          <hemisphereLight args={['#d6ebff', '#c7b79c', 0.95]} />
          <ambientLight intensity={0.16} />
          <DirLight position={[18, 28, 15]} target={[-1, 0, -2]} color="#fff0d2" intensity={2.9} size={20} far={95} />
        </>
      )}

      {/* ------------------------------ Deck -------------------------------- */}
      <Box size={[24, 0.7, 9.2]} position={[0, -0.35, 4.4]} color="#d8cbb5" rough={0.85} />
      <Box size={[4, 0.7, 7.2]} position={[-10, -0.35, -3.8]} color="#d8cbb5" rough={0.85} />
      <Box size={[10, 0.7, 7.2]} position={[7, -0.35, -3.8]} color="#d8cbb5" rough={0.85} />
      <Box size={[10, 0.7, 1.2]} position={[-3, -0.35, -6.8]} color="#d8cbb5" rough={0.85} />
      {/* junta decorativa de solárium */}
      <Box size={[4.6, 0.03, 8.6]} position={[2.1, 0.015, 4.6]} color="#e2d7c5" rough={0.9} cast={false} />

      {/* ------------------------------ Piscina ----------------------------- */}
      {/* vaso */}
      <Box size={[10, 0.12, 6]} position={[-3, -1.36, -3.2]} color="#7fd0e0" rough={0.35} />
      <Box size={[10, 1.36, 0.1]} position={[-3, -0.68, -6.24]} color="#8fd8e5" rough={0.35} />
      <Box size={[0.1, 1.36, 6]} position={[-8.0, -0.68, -3.2]} color="#8fd8e5" rough={0.35} />
      <Box size={[0.1, 1.36, 6]} position={[2.0, -0.68, -3.2]} color="#8fd8e5" rough={0.35} />
      <Box size={[10, 1.36, 0.1]} position={[-3, -0.68, -0.2]} color="#8fd8e5" rough={0.35} />
      {/* agua */}
      <mesh position={[-3, -0.62, -3.2]} renderOrder={1}>
        <boxGeometry args={[9.86, 1.25, 5.86]} />
        <meshPhysicalMaterial
          color={waterColor}
          emissive={waterEmissive}
          emissiveIntensity={waterIntensity}
          transparent
          opacity={0.72}
          roughness={0.04}
          metalness={0.25}
          clearcoat={1}
          depthWrite={false}
        />
      </mesh>
      {/* borde infinito */}
      <Box size={[10.1, 0.34, 0.1]} position={[-3, -0.18, -6.3]} color="#9fe6f2" emissive="#4cc4e2" emissiveIntensity={night ? 1.4 : 0.45} rough={0.1} metal={0.3} cast={false} />
      {/* escalerilla */}
      {[-1.2, -0.8].map((z) => (
        <Torus key={z} args={[0.22, 0.028, 10, 24, Math.PI]} position={[1.75, 0.02, z]} rotation={[Math.PI / 2, 0, Math.PI / 2]} color="#d0d5d9" rough={0.2} metal={0.85} />
      ))}
      {/* coping */}
      <Box size={[10.9, 0.05, 0.36]} position={[-3, 0.025, 0.02]} color="#efe8da" rough={0.6} cast={false} />
      <Box size={[0.36, 0.05, 6.4]} position={[-8.2, 0.025, -3.2]} color="#efe8da" rough={0.6} cast={false} />
      <Box size={[0.36, 0.05, 6.4]} position={[2.2, 0.025, -3.2]} color="#efe8da" rough={0.6} cast={false} />
      <Box size={[10.9, 0.05, 0.3]} position={[-3, 0.025, -6.4]} color="#efe8da" rough={0.6} cast={false} />

      {/* ------------------------------ Jacuzzi ----------------------------- */}
      <group position={[-10.2, 0, -3.4]}>
        <Cyl args={[1.5, 1.55, 0.58, 40]} position={[0, 0.29, 0]} color="#e9e1d2" rough={0.55} />
        <Cyl args={[1.26, 1.26, 0.04, 40]} position={[0, 0.585, 0]} color={night ? '#1f86b3' : '#35b9da'} emissive="#2aa7d6" emissiveIntensity={jacuzziGlow} rough={0.05} metal={0.25} />
        <Cyl args={[1.32, 1.32, 0.05, 40]} position={[0, 0.6, 0]} color="#c9bfae" rough={0.5} transparent opacity={0} cast={false} />
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const a = (i / 6) * Math.PI * 2
          return <Sph key={i} radius={0.07} position={[Math.cos(a) * 0.55, 0.61, Math.sin(a) * 0.55]} scale={[1, 0.35, 1]} color="#e6f8ff" rough={0.3} cast={false} />
        })}
      </group>

      {/* ------------------------------ Solárium ---------------------------- */}
      {[-6.4, -4.9, -3.4, -1.9].map((x) => (
        <Lounger key={x} position={[x, 0, 3.7]} rotation={Math.PI} cushion="#f3eee4" frame="#8b6a48" towel={x === -4.9 || x === -1.9 ? '#d8b26a' : '#2f8f78'} />
      ))}
      {[-5.65, -2.65].map((x) => (
        <group key={x} position={[x, 0, 3.55]}>
          <Cyl args={[0.22, 0.22, 0.04, 20]} position={[0, 0.44, 0]} color="#eee8de" rough={0.4} />
          <Cyl args={[0.03, 0.03, 0.42, 10]} position={[0, 0.21, 0]} color="#8b6a48" rough={0.5} metal={0.3} />
          <Cyl args={[0.17, 0.18, 0.03, 20]} position={[0, 0.015, 0]} color="#8b6a48" rough={0.5} metal={0.3} />
          <Cyl args={[0.04, 0.05, 0.16, 12]} position={[0.05, 0.54, 0.02]} color="#2fbf8f" rough={0.3} />
        </group>
      ))}
      <Umbrella position={[-7.3, 0, 4.15]} radius={1.3} fabric="#f3ecdd" height={2.45} rot={0.3} />
      <Umbrella position={[-1.0, 0, 4.15]} radius={1.3} fabric="#f3ecdd" height={2.45} rot={0.8} />

      {/* ------------------------------ Daybeds + pérgola ------------------- */}
      <Daybed position={[4.75, 0, 4.5]} rotation={Math.PI} />
      <Daybed position={[7.3, 0, 4.5]} rotation={Math.PI} color="#e9e2d4" accent="#d8b26a" />
      {[[3.0, 2.2], [9.0, 2.2], [3.0, 6.8], [9.0, 6.8]].map(([x, z], i) => (
        <Box key={i} size={[0.18, 3.0, 0.18]} position={[x, 1.5, z]} color="#8b6a48" rough={0.75} />
      ))}
      <Box size={[6.4, 0.18, 0.18]} position={[6.0, 3.02, 2.2]} color="#8b6a48" rough={0.75} />
      <Box size={[6.4, 0.18, 0.18]} position={[6.0, 3.02, 6.8]} color="#8b6a48" rough={0.75} />
      <InstancedBoxes items={pergolaSlats} color="#a9794f" rough={0.75} />
      {/* guirnalda de luces */}
      <InstancedBoxes items={barStringLights} color="#ffe6b8" emissive="#ffd08a" emissiveIntensity={night ? 2.6 : 0.6} rough={0.4} cast={false} />
      <Plant position={[3.0, 0, 7.3]} variant="bush" scale={0.85} pot="#b58a60" />
      <Plant position={[9.0, 0, 7.3]} variant="round" scale={0.7} pot="#e9e2d6" />

      {/* ------------------------------ Pool bar ---------------------------- */}
      {/* barra */}
      <Box size={[1.0, 0.12, 5.0]} position={[10.35, 0.06, -1.4]} color="#2a2622" rough={0.6} />
      <RBox size={[0.95, 0.98, 5.0]} radius={0.02} position={[10.35, 0.58, -1.4]} color="#45362b" rough={0.7} />
      <InstancedBoxes items={barSlats} color={SLAT} rough={0.7} />
      <Box size={[1.18, 0.07, 5.28]} position={[10.35, 1.1, -1.4]} color="#f0ebe1" rough={0.22} />
      <Box size={[1.18, 0.07, 0.08]} position={[10.35, 0.58, -4.04]} color="#f0ebe1" rough={0.22} />
      <Box size={[1.18, 0.07, 0.08]} position={[10.35, 0.58, 1.24]} color="#f0ebe1" rough={0.22} />
      {/* coctelería sobre la barra */}
      {[-3.0, -2.2, -0.6, 0.4].map((z, i) => (
        <Cyl key={z} args={[0.045, 0.035, 0.16, 14]} position={[10.2 - (i % 2) * 0.18, 1.215, z]} color={i % 2 ? '#2fbf8f' : '#f1c94a'} rough={0.2} transparent opacity={0.85} emissive={i % 2 ? '#2fbf8f' : '#f1c94a'} emissiveIntensity={0.25} />
      ))}
      <Plant position={[10.45, 1.135, -0.9]} variant="bush" scale={0.34} pot="#efe9df" />
      {/* banquetas */}
      {[-3.2, -1.9, -0.6, 0.7].map((z) => (
        <BarStool key={z} position={[9.25, 0, z]} rotation={Math.PI / 2} seat="#b98a5c" leg="#202224" height={0.76} />
      ))}
      {/* back bar */}
      <RBox size={[0.72, 1.0, 5.2]} radius={0.02} position={[11.52, 0.5, -1.4]} color="#3a2f28" rough={0.65} />
      <Box size={[0.82, 0.05, 5.32]} position={[11.52, 1.03, -1.4]} color="#d8d1c4" rough={0.4} />
      <Box size={[0.12, 2.7, 5.3]} position={[11.86, 1.35, -1.4]} color="#3a2f28" rough={0.7} />
      {[1.58, 1.98, 2.38].map((y) => (
        <Box key={y} size={[0.36, 0.05, 4.9]} position={[11.68, y, -1.4]} color="#a9794f" rough={0.6} />
      ))}
      {bottles.map((b, i) => (
        <Cyl key={i} args={[0.035, 0.04, b.h, 10]} position={b.position} color={b.c} rough={0.25} metal={0.1} emissive={night ? b.c : '#000000'} emissiveIntensity={night ? 0.35 : 0} />
      ))}
      <Sign text="POOL BAR" position={[11.78, 2.86, -1.4]} rotation={[0, -Math.PI / 2, 0]} height={0.32} color="#8ef2cf" weight={800} spacing={10} />
      {/* pérgola del bar */}
      {[-4.3, 1.5].map((z) => (
        <Box key={z} size={[0.16, 3.0, 0.16]} position={[9.95, 1.5, z]} color="#8b6a48" rough={0.75} />
      ))}
      <Box size={[0.16, 0.16, 6.1]} position={[9.95, 3.05, -1.4]} color="#8b6a48" rough={0.75} />
      <Box size={[2.25, 0.14, 0.16]} position={[11.0, 3.03, -4.3]} color="#8b6a48" rough={0.75} />
      <Box size={[2.25, 0.14, 0.16]} position={[11.0, 3.03, 1.5]} color="#8b6a48" rough={0.75} />
      <InstancedBoxes items={barPergolaSlats} color="#a9794f" rough={0.75} />
      {[-3.3, -1.4, 0.5].map((z) => (
        <Pendant key={z} position={[10.1, 2.0, z]} drop={0.85} radius={0.14} color="#f3e3c8" />
      ))}

      {/* ------------------------------ Palmeras y jardineras -------------- */}
      <Plant variant="palm" position={[-11.15, 0, -6.6]} scale={0.95} pot="#e3dccf" />
      <Plant variant="palm" position={[3.1, 0, -6.6]} scale={0.82} pot="#e3dccf" />
      <Plant variant="palm" position={[-11.15, 0, 8.1]} scale={0.95} pot="#e3dccf" />
      <Plant variant="palm" position={[11.2, 0, 8.1]} scale={0.9} pot="#e3dccf" />
      <Plant variant="round" position={[-11.3, 0, 0.4]} scale={0.72} pot="#e9e2d6" />
      <Plant variant="snake" position={[2.7, 0, 0.6]} scale={1.15} pot="#e9e2d6" />
      {/* jardineras */}
      {[
        [-9.8, 8.55, 2.2],
        [8.2, 0.55, 1.6],
      ].map(([x, z, w], i) => (
        <group key={i}>
          <RBox size={[w, 0.42, 0.5]} radius={0.04} position={[x, 0.21, z]} color="#b58a60" rough={0.8} />
          <Sph radius={0.28} position={[x - w * 0.28, 0.56, z]} color="#3c8454" flat detail={1} />
          <Sph radius={0.24} position={[x + w * 0.1, 0.54, z + 0.03]} color="#2f6b45" flat detail={1} />
          <Sph radius={0.26} position={[x + w * 0.3, 0.57, z]} color="#4f9a63" flat detail={1} />
        </group>
      ))}

      {/* barandas de vidrio en las esquinas traseras */}
      <Glass size={[4.0, 1.05, 0.05]} position={[-10, 0.58, -7.35]} opacity={0.2} />
      <Box size={[4.05, 0.05, 0.07]} position={[-10, 1.12, -7.35]} color="#3a3c3b" rough={0.35} metal={0.6} />
      <Glass size={[10.0, 1.05, 0.05]} position={[7, 0.58, -7.35]} opacity={0.2} />
      <Box size={[10.05, 0.05, 0.07]} position={[7, 1.12, -7.35]} color="#3a3c3b" rough={0.35} metal={0.6} />

      {/* ------------------------------ Skyline ----------------------------- */}
      <CityBackdrop
        position={[0, 0, 0]}
        mode={mode}
        seed={14}
        count={34}
        spread={170}
        zNear={26}
        zFar={100}
        baseY={-17}
        topMin={-7}
        topMax={17}
        ground="#7fa2ad"
        buildingColor="#7e97a2"
        lit={0.46}
      />
    </group>
  )
}
