import { useMemo } from 'react'
import { Box, RBox, Cyl, Sph, Torus, Glass, Sign, InstancedBoxes, DirLight, PointLight, Plant, CityBackdrop } from '../../three/kit'
import { Treadmill } from '../../three/furniture'

function Dumbbell({ y, z }) {
  return (
    <group position={[7.38, y, z]}>
      <Cyl args={[0.018, 0.018, 0.24, 8]} position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]} color="#c9ccd0" rough={0.3} metal={0.85} />
      <Cyl args={[0.075, 0.075, 0.075, 8]} position={[-0.14, 0, 0]} rotation={[0, 0, Math.PI / 2]} color="#1a1c1f" rough={0.5} metal={0.3} />
      <Cyl args={[0.075, 0.075, 0.075, 8]} position={[0.14, 0, 0]} rotation={[0, 0, Math.PI / 2]} color="#1a1c1f" rough={0.5} metal={0.3} />
    </group>
  )
}

function Kettlebell({ position }) {
  return (
    <group position={position}>
      <Sph radius={0.12} position={[0, 0.13, 0]} color="#1c1e20" rough={0.45} metal={0.35} detail={2} />
      <Torus args={[0.075, 0.02, 8, 18]} position={[0, 0.27, 0]} color="#1c1e20" rough={0.4} metal={0.4} />
    </group>
  )
}

export default function Gym({ mode = 'day' }) {
  const floorLinesX = useMemo(() => Array.from({ length: 15 }, (_, i) => ({ position: [-7 + i, 0.004, 0], size: [0.02, 0.004, 12] })), [])
  const floorLinesZ = useMemo(() => Array.from({ length: 11 }, (_, i) => ({ position: [0, 0.004, -5 + i], size: [16, 0.004, 0.02] })), [])
  const mullions = useMemo(() => [-5.7, -3.8, -1.9, 0, 1.9, 3.8, 5.7].map((z) => ({ position: [-8.0, 1.72, z], size: [0.1, 3.44, 0.08] })), [])
  const dumbbellZs = useMemo(() => [-3.45, -3.05, -2.65, -2.25, -1.85, -1.45, -1.05], [])
  const lightStrips = useMemo(() => [-3.6, -1.2, 1.2, 3.6].map((z) => [z]), [])

  return (
    <group>
      {/* ------------------------------ Luces ------------------------------- */}
      <hemisphereLight args={['#f1f5f8', '#4f5558', 0.68]} />
      <ambientLight intensity={0.15} />
      <DirLight position={[-13, 9, 4]} target={[0, 1, 0]} color="#e7f1ff" intensity={2.5} size={11} far={48} />
      <directionalLight position={[4, 7, 5]} color="#ffe8cd" intensity={0.55} />
      <PointLight position={[0, 3.3, 0]} color="#ffe2bd" intensity={20} distance={15} />
      <PointLight position={[5.2, 2.8, 2.6]} color="#eafff5" intensity={11} distance={11} />
      <PointLight position={[-3.2, 3.2, -4.2]} color="#ffe2bd" intensity={10} distance={9} />

      {/* ------------------------------ Suelo, techo y muros ---------------- */}
      <Box size={[16.5, 0.2, 12.5]} position={[0, -0.1, 0]} color="#2c3135" rough={0.92} cast={false} />
      <InstancedBoxes items={floorLinesX} color="#24282c" rough={0.92} cast={false} />
      <InstancedBoxes items={floorLinesZ} color="#24282c" rough={0.92} cast={false} />
      {/* franja de césped funcional bajo las cintas */}
      <Box size={[2.6, 0.02, 11.4]} position={[-6.35, 0.012, 0]} color="#2f6a52" rough={0.95} cast={false} />
      <Box size={[0.06, 0.025, 11.4]} position={[-5.02, 0.014, 0]} color="#e9e2d6" rough={0.7} cast={false} />
      <Box size={[16.8, 0.14, 12.8]} position={[0, 3.87, 0]} color="#22272a" rough={0.9} cast={false} />
      {lightStrips.map(([z]) => (
        <Box key={z} size={[11, 0.05, 0.16]} position={[-0.5, 3.78, z]} color="#fff3dd" emissive="#ffe1b2" emissiveIntensity={2.3} cast={false} />
      ))}
      {/* muro de fondo con espejo */}
      <Box size={[16.5, 3.8, 0.16]} position={[0, 1.9, -6.08]} color="#dcd7cd" rough={0.9} />
      <Box size={[6.2, 2.95, 0.04]} position={[3.6, 1.6, -5.97]} color="#cfe0e3" rough={0.05} metal={1} />
      <Box size={[6.3, 0.08, 0.07]} position={[3.6, 3.1, -5.95]} color="#1d2022" rough={0.4} metal={0.5} />
      <Box size={[6.3, 0.08, 0.07]} position={[3.6, 0.1, -5.95]} color="#1d2022" rough={0.4} metal={0.5} />
      <Box size={[0.08, 3.05, 0.07]} position={[0.5, 1.6, -5.95]} color="#1d2022" rough={0.4} metal={0.5} />
      <Box size={[0.08, 3.05, 0.07]} position={[6.7, 1.6, -5.95]} color="#1d2022" rough={0.4} metal={0.5} />
      {/* muro derecho oscuro con rótulo */}
      <Box size={[0.16, 3.8, 12.5]} position={[8.08, 1.9, 0]} color="#2c3236" rough={0.85} />
      <Sign text="GREEN FITNESS" sub="WELLNESS CENTER" position={[7.98, 2.72, -2.3]} rotation={[0, -Math.PI / 2, 0]} height={0.9} color="#8ef2cf" subColor="#f1ece2" weight={800} spacing={8} />
      <Box size={[0.05, 0.14, 3.4]} position={[7.99, 1.28, -2.3]} color="#2fbf8f" emissive="#2fbf8f" emissiveIntensity={0.8} rough={0.4} cast={false} />
      {/* muro frontal */}
      <Box size={[16.5, 3.8, 0.16]} position={[0, 1.9, 6.08]} color="#363c40" rough={0.88} />
      <Box size={[1.1, 2.3, 0.06]} position={[-2.6, 1.15, 5.98]} color="#23282b" rough={0.4} metal={0.4} />
      <Glass size={[0.86, 2.0, 0.04]} position={[-2.6, 1.2, 5.94]} opacity={0.25} />
      <Box size={[0.03, 0.4, 0.05]} position={[-2.25, 1.15, 5.9]} color="#d8b26a" rough={0.3} metal={0.9} />
      <Sign text="ACCESO RESIDENTES" position={[-2.6, 2.62, 5.98]} rotation={[0, Math.PI, 0]} height={0.17} color="#d8b26a" weight={700} spacing={8} />
      {/* ventanal izquierdo */}
      <Glass size={[0.05, 3.4, 11.5]} position={[-8.02, 1.72, 0]} opacity={0.12} />
      <InstancedBoxes items={mullions} color="#1c2124" rough={0.35} metal={0.55} />
      <Box size={[0.24, 0.42, 12.5]} position={[-8.02, 3.6, 0]} color="#1c2124" rough={0.4} metal={0.5} />
      <Box size={[0.24, 0.14, 12.5]} position={[-8.02, 0.07, 0]} color="#1c2124" rough={0.4} metal={0.5} />

      {/* ------------------------------ Cardio ------------------------------ */}
      <Treadmill position={[-6.1, 0, -2.0]} rotation={Math.PI / 2} screen={0} />
      <Treadmill position={[-6.1, 0, 0.0]} rotation={Math.PI / 2} screen={1} />
      <Treadmill position={[-6.1, 0, 2.0]} rotation={Math.PI / 2} screen={2} />
      {/* entrenador funcional en la esquina trasera */}
      <group position={[-5.6, 0, -4.55]}>
        {[-6.35, -4.85].map((x) => (
          <group key={x}>
            <Box size={[0.16, 2.25, 0.3]} position={[x, 1.125, 0]} color="#22262a" rough={0.4} metal={0.55} />
            <RBox size={[0.3, 0.92, 0.2]} radius={0.02} position={[x + (x < -5.6 ? 0.24 : -0.24), 0.6, 0.06]} color="#101214" rough={0.5} metal={0.4} />
          </group>
        ))}
        <Box size={[1.66, 0.16, 0.3]} position={[0, 2.24, 0]} color="#22262a" rough={0.4} metal={0.55} />
        <Box size={[1.9, 0.08, 0.46]} position={[0, 0.04, 0]} color="#22262a" rough={0.4} metal={0.55} />
        <Cyl args={[0.012, 0.012, 0.9, 8]} position={[-5.85, 1.45, 0.22]} rotation={[0.35, 0, 0]} color="#c9ccd0" rough={0.3} metal={0.8} />
        <Cyl args={[0.012, 0.012, 0.9, 8]} position={[-5.15, 1.45, 0.22]} rotation={[0.35, 0, 0]} color="#c9ccd0" rough={0.3} metal={0.8} />
        <Torus args={[0.09, 0.016, 8, 16]} position={[-5.85, 1.0, 0.36]} color="#d8b26a" rough={0.3} metal={0.8} />
        <Torus args={[0.09, 0.016, 8, 16]} position={[-5.15, 1.0, 0.36]} color="#d8b26a" rough={0.3} metal={0.8} />
      </group>

      {/* ------------------------------ Zona de fuerza ---------------------- */}
      <group position={[3.2, 0, 0]}>
        {/* rack */}
        {[2.1, 4.3].map((x) => (
          <group key={x}>
            <Box size={[0.12, 2.35, 0.12]} position={[x, 1.175, -5.2]} color="#1f2326" rough={0.4} metal={0.55} />
            <Box size={[0.12, 0.08, 1.0]} position={[x, 0.06, -5.2]} color="#1f2326" rough={0.4} metal={0.55} />
            <Box size={[0.14, 0.08, 0.16]} position={[x, 1.45, -5.14]} color="#d8b26a" rough={0.3} metal={0.8} />
          </group>
        ))}
        <Box size={[2.44, 0.1, 0.1]} position={[0, 2.3, -5.2]} color="#1f2326" rough={0.4} metal={0.55} />
        {/* barra con discos */}
        <Cyl args={[0.025, 0.025, 2.4, 12]} position={[0, 1.52, -5.1]} rotation={[0, 0, Math.PI / 2]} color="#c9ccd0" rough={0.25} metal={0.9} />
        {[-1.02, -0.94, 1.02, 0.94].map((x, i) => (
          <Cyl key={i} args={[0.23, 0.23, 0.055, 26]} position={[x, 1.52, -5.1]} rotation={[0, 0, Math.PI / 2]} color="#17191b" rough={0.55} metal={0.25} />
        ))}
        <Cyl args={[0.045, 0.045, 0.16, 8]} position={[-1.18, 1.52, -5.1]} rotation={[0, 0, Math.PI / 2]} color="#d8b26a" rough={0.3} metal={0.85} />
        <Cyl args={[0.045, 0.045, 0.16, 8]} position={[1.18, 1.52, -5.1]} rotation={[0, 0, Math.PI / 2]} color="#d8b26a" rough={0.3} metal={0.85} />
        {/* banco */}
        <Box size={[0.34, 0.11, 1.25]} position={[0, 0.5, -4.45]} color="#1b1e20" rough={0.7} />
        <RBox size={[0.36, 0.1, 1.22]} radius={0.04} position={[0, 0.59, -4.45]} color="#7a2f2f" rough={0.85} />
        {[-4.95, -3.95].map((z) => (
          <Box key={z} size={[0.5, 0.44, 0.08]} position={[0, 0.22, z]} color="#22262a" rough={0.4} metal={0.55} />
        ))}
      </group>
      {/* soporte de mancuernas en el muro derecho */}
      <group>
        <Box size={[0.56, 0.05, 3.1]} position={[7.42, 0.46, -2.25]} color="#1d2124" rough={0.4} metal={0.5} />
        <Box size={[0.56, 0.05, 3.1]} position={[7.42, 0.88, -2.25]} color="#1d2124" rough={0.4} metal={0.5} />
        {[-3.75, -0.75].map((z) => (
          <Box key={z} size={[0.56, 0.94, 0.07]} position={[7.42, 0.47, z]} color="#1d2124" rough={0.4} metal={0.5} />
        ))}
        {dumbbellZs.map((z) => (
          <Dumbbell key={`a${z}`} y={0.56} z={z} />
        ))}
        {dumbbellZs.map((z) => (
          <Dumbbell key={`b${z}`} y={0.98} z={z} />
        ))}
      </group>

      {/* ------------------------------ Yoga & stretching ------------------- */}
      <group>
        {[
          [4.55, '#2f8f78'],
          [5.45, '#d8b26a'],
          [6.35, '#3c8454'],
        ].map(([x, c]) => (
          <RBox key={x} size={[0.64, 0.025, 1.75]} radius={0.02} position={[x, 0.022, 3.05]} color={c} rough={0.95} cast={false} />
        ))}
        <Sph radius={0.4} position={[6.95, 0.41, 4.95]} color="#b9c6ca" rough={0.55} detail={2} />
        <Sph radius={0.34} position={[6.05, 0.36, 5.15]} color="#2f8f78" rough={0.55} detail={2} />
        <Kettlebell position={[4.1, 0, 5.05]} />
        <Kettlebell position={[4.55, 0, 5.25]} />
        <Kettlebell position={[4.95, 0, 4.98]} />
        <Cyl args={[0.085, 0.085, 0.62, 16]} position={[3.85, 0.1, 4.15]} rotation={[0, 0, Math.PI / 2]} color="#2f8f78" rough={0.7} />
        <RBox size={[0.32, 0.1, 0.22]} radius={0.03} position={[4.75, 0.07, 4.15]} color="#d8b26a" rough={0.8} />
      </group>

      {/* ------------------------------ Estación de agua & plantas ---------- */}
      <group position={[-7.55, 0, 4.8]}>
        <RBox size={[0.72, 0.94, 1.5]} radius={0.03} position={[0, 0.47, 0]} color="#2b3134" rough={0.6} />
        <Box size={[0.78, 0.05, 1.56]} position={[0, 0.965, 0]} color="#e9e2d6" rough={0.35} />
        {[4.35, 4.65].map((z) => (
          <Cyl key={z} args={[0.045, 0.04, 0.22, 14]} position={[0.05, 1.1, z - 4.8]} color="#8ef2cf" rough={0.2} transparent opacity={0.85} />
        ))}
        <RBox size={[0.34, 0.06, 0.42]} radius={0.02} position={[0, 1.02, 0.44]} color="#f3efe6" rough={0.95} />
        <RBox size={[0.34, 0.06, 0.42]} radius={0.02} position={[0, 1.08, 0.44]} color="#e9e2d6" rough={0.95} />
        <RBox size={[0.34, 0.06, 0.42]} radius={0.02} position={[0, 1.14, 0.44]} color="#2f8f78" rough={0.95} />
      </group>
      <Plant position={[2.0, 0, 5.3]} variant="round" scale={0.95} pot="#2a2f2d" />
      <Plant position={[7.45, 0, 5.3]} variant="snake" scale={1.25} pot="#e9e2d6" />
      <Plant position={[-0.1, 0, -5.45]} variant="round" scale={1.0} pot="#e9e2d6" />

      {/* ------------------------------ Skyline ----------------------------- */}
      <CityBackdrop
        position={[-8.2, 0, 0]}
        rotation={[0, Math.PI / 2, 0]}
        mode={mode}
        seed={18}
        count={24}
        spread={100}
        zNear={15}
        zFar={52}
        baseY={-15}
        topMin={-7}
        topMax={18}
        ground="#8aa0a8"
        buildingColor="#8298a2"
        lit={0.42}
      />
    </group>
  )
}
