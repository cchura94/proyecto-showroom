import { Box, Cone, Cyl, Glass, RBox, Sph, TV } from './kit'

export const PALETTE = {
  oak: '#c8a97e',
  walnut: '#7a5a3e',
  darkWood: '#3a2f28',
  cream: '#f1ece2',
  linen: '#cfc7b8',
  sage: '#9eb3a2',
  forest: '#1f4d3d',
  emerald: '#2fbf8f',
  teal: '#216e63',
  gold: '#d8b26a',
  brass: '#c9a35a',
  charcoal: '#23272b',
  black: '#121416',
  white: '#f8f6f1',
  stone: '#d9d3c7',
}

const g = (position, rotation = 0) => ({ position, rotation: [0, rotation, 0] })
export const at = g

// ---------------------------------------------------------------------------

export function Sofa({ position = [0, 0, 0], rotation = 0, color = '#c9c1b2', seats = 3, depth = 0.95, accent = ['#2f6f5a', '#d8b26a'], legs = '#3a2c20' }) {
  const width = seats * 0.92 + 0.5
  const cw = (width - 0.5) / seats
  const seatY = 0.5
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      {/* patas */}
      {[-1, 1].map((sx) =>
        [-1, 1].map((sz) => (
          <Cyl key={`${sx}${sz}`} args={[0.03, 0.025, 0.12, 8]} position={[sx * (width / 2 - 0.16), 0.06, sz * (depth / 2 - 0.14)]} color={legs} rough={0.6} />
        )),
      )}
      {/* base y brazos */}
      <RBox size={[width, 0.26, depth]} radius={0.07} position={[0, 0.25, 0]} color={color} rough={0.95} />
      {[-1, 1].map((sx) => (
        <RBox key={sx} size={[0.26, 0.58, depth]} radius={0.09} position={[sx * (width / 2 - 0.13), 0.58, 0]} color={color} rough={0.95} />
      ))}
      {/* respaldo */}
      <RBox size={[width - 0.2, 0.62, 0.26]} radius={0.09} position={[0, 0.72, -depth / 2 + 0.16]} color={color} rough={0.95} />
      {/* asientos y cojines */}
      {Array.from({ length: seats }, (_, i) => {
        const x = -width / 2 + 0.25 + cw * (i + 0.5)
        return (
          <group key={i}>
            <RBox size={[cw - 0.04, 0.19, depth - 0.34]} radius={0.07} position={[x, seatY, 0.09]} color={color} rough={0.95} />
            <RBox
              size={[cw - 0.08, 0.4, 0.17]}
              radius={0.07}
              position={[x, 0.8, -depth / 2 + 0.36]}
              rotation={[-0.14, 0, 0]}
              color={color}
              rough={0.95}
            />
          </group>
        )
      })}
      {/* cojines decorativos */}
      <RBox size={[0.42, 0.42, 0.14]} radius={0.07} position={[-width / 2 + 0.62, 0.82, -depth / 2 + 0.55]} rotation={[-0.25, 0.22, 0.18]} color={accent[0]} rough={1} />
      <RBox size={[0.4, 0.4, 0.14]} radius={0.07} position={[width / 2 - 0.64, 0.82, -depth / 2 + 0.55]} rotation={[-0.25, -0.2, -0.15]} color={accent[1] ?? accent[0]} rough={1} />
    </group>
  )
}

export function Armchair({ position = [0, 0, 0], rotation = 0, color = '#b9ad9a', accent = '#2f6f5a', legs = '#3a2c20' }) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      {[-1, 1].map((sx) =>
        [-1, 1].map((sz) => (
          <Cyl key={`${sx}${sz}`} args={[0.026, 0.022, 0.14, 8]} position={[sx * 0.34, 0.07, sz * 0.3]} color={legs} rough={0.6} />
        )),
      )}
      <RBox size={[0.86, 0.24, 0.84]} radius={0.07} position={[0, 0.3, 0]} color={color} rough={0.95} />
      {[-1, 1].map((sx) => (
        <RBox key={sx} size={[0.2, 0.52, 0.84]} radius={0.08} position={[sx * 0.36, 0.58, 0]} color={color} rough={0.95} />
      ))}
      <RBox size={[0.66, 0.6, 0.22]} radius={0.08} position={[0, 0.74, -0.3]} color={color} rough={0.95} />
      <RBox size={[0.6, 0.18, 0.56]} radius={0.06} position={[0, 0.5, 0.07]} color={color} rough={0.95} />
      <RBox size={[0.36, 0.36, 0.12]} radius={0.06} position={[0.06, 0.76, -0.1]} rotation={[-0.25, 0.1, 0.12]} color={accent} rough={1} />
    </group>
  )
}

export function CoffeeTable({ position = [0, 0, 0], rotation = 0, shape = 'round', radius = 0.55, size = [1.2, 0.65], height = 0.38, top = '#ebe5da', base = '#b88d5c', decor = true }) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      {shape === 'round' ? (
        <>
          <Cyl args={[radius, radius, 0.05, 36]} position={[0, height, 0]} color={top} rough={0.35} />
          <Cyl args={[radius * 0.5, radius * 0.68, height - 0.03, 24]} position={[0, (height - 0.03) / 2, 0]} color={base} rough={0.7} />
        </>
      ) : (
        <>
          <RBox size={[size[0], 0.06, size[1]]} radius={0.02} position={[0, height, 0]} color={top} rough={0.4} />
          {[-1, 1].map((sx) =>
            [-1, 1].map((sz) => (
              <Box key={`${sx}${sz}`} size={[0.05, height, 0.05]} position={[sx * (size[0] / 2 - 0.1), height / 2, sz * (size[1] / 2 - 0.08)]} color={base} rough={0.6} />
            )),
          )}
        </>
      )}
      {decor && (
        <>
          <Box size={[0.3, 0.035, 0.22]} position={[-0.16, height + 0.048, 0.06]} rotation={[0, 0.3, 0]} color="#1f4d3d" rough={0.8} />
          <Box size={[0.26, 0.03, 0.19]} position={[-0.15, height + 0.075, 0.07]} rotation={[0, 0.15, 0]} color="#d8b26a" rough={0.8} />
          <Cyl args={[0.05, 0.07, 0.2, 16]} position={[0.18, height + 0.125, -0.04]} color="#e9e2d6" rough={0.4} />
          <Sph radius={0.09} position={[0.18, height + 0.3, -0.04]} scale={[1, 0.8, 1]} color="#4f9a63" flat />
        </>
      )}
    </group>
  )
}

export function Chair({ position = [0, 0, 0], rotation = 0, color = '#cdb89b', leg = '#2a2622', seatH = 0.46 }) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <RBox size={[0.46, 0.07, 0.46]} radius={0.05} position={[0, seatH, 0]} color={color} rough={0.9} />
      <RBox size={[0.44, 0.44, 0.06]} radius={0.05} position={[0, seatH + 0.3, -0.21]} rotation={[-0.1, 0, 0]} color={color} rough={0.9} />
      {[-1, 1].map((sx) =>
        [-1, 1].map((sz) => (
          <Cyl key={`${sx}${sz}`} args={[0.022, 0.018, seatH, 8]} position={[sx * 0.19, seatH / 2, sz * 0.19]} color={leg} rough={0.6} />
        )),
      )}
    </group>
  )
}

export function Stool({ position = [0, 0, 0], rotation = 0, seat = '#c9a06c', leg = '#26221f', height = 0.72, radius = 0.19 }) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <Cyl args={[radius, radius, 0.055, 24]} position={[0, height, 0]} color={seat} rough={0.8} />
      {[0, 1, 2, 3].map((i) => {
        const a = (i / 4) * Math.PI * 2 + Math.PI / 4
        return (
          <Cyl
            key={i}
            args={[0.018, 0.014, height + 0.1, 8]}
            position={[Math.cos(a) * 0.2, (height + 0.1) / 2, Math.sin(a) * 0.2]}
            rotation={[Math.sin(a) * 0.18, 0, -Math.cos(a) * 0.18]}
            color={leg}
            rough={0.5}
            metal={0.4}
          />
        )
      })}
      <TorusSmall position={[0, 0.24, 0]} radius={0.185} />
    </group>
  )
}

function TorusSmall({ position, radius = 0.18, color = '#c9a35a' }) {
  return (
    <mesh position={position} rotation={[Math.PI / 2, 0, 0]} castShadow>
      <torusGeometry args={[radius, 0.012, 8, 28]} />
      <meshStandardMaterial color={color} roughness={0.35} metalness={0.7} />
    </mesh>
  )
}

export function BarStool({ position = [0, 0, 0], rotation = 0, seat = '#b98a5c', leg = '#202224', height = 0.78 }) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <Cyl args={[0.19, 0.19, 0.06, 24]} position={[0, height, 0]} color={seat} rough={0.85} />
      <RBox size={[0.36, 0.22, 0.05]} radius={0.04} position={[0, height + 0.24, -0.17]} rotation={[-0.12, 0, 0]} color={seat} rough={0.85} />
      <Cyl args={[0.022, 0.02, height, 10]} position={[0, height / 2, 0]} color={leg} rough={0.4} metal={0.6} />
      <Cyl args={[0.2, 0.22, 0.03, 24]} position={[0, 0.015, 0]} color={leg} rough={0.4} metal={0.6} />
      <TorusSmall position={[0, 0.26, 0]} radius={0.15} color={leg} />
    </group>
  )
}

export function DiningSet({ position = [0, 0, 0], rotation = 0, size = [2.2, 1.0], top = '#e7dfd2', base = '#3a332d', chairColor = '#cdb89b', chairs = 6, decor = true }) {
  const [w, d] = size
  const chairPositions = []
  // lados largos
  const perSide = 2
  for (let i = 0; i < perSide; i++) {
    const x = -w / 2 + (w / (perSide + 1)) * (i + 1)
    chairPositions.push({ p: [x, 0, d / 2 + 0.32], r: Math.PI })
    chairPositions.push({ p: [x, 0, -d / 2 - 0.32], r: 0 })
  }
  if (chairs >= 6) {
    chairPositions.push({ p: [w / 2 + 0.34, 0, 0], r: -Math.PI / 2 })
    chairPositions.push({ p: [-w / 2 - 0.34, 0, 0], r: Math.PI / 2 })
  }
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <RBox size={[w, 0.06, d]} radius={0.025} position={[0, 0.74, 0]} color={top} rough={0.45} />
      {[-1, 1].map((s) => (
        <RBox key={s} size={[0.1, 0.71, d * 0.72]} radius={0.02} position={[s * (w / 2 - 0.32), 0.355, 0]} color={base} rough={0.6} />
      ))}
      <RBox size={[w - 0.8, 0.08, 0.1]} radius={0.02} position={[0, 0.4, 0]} color={base} rough={0.6} />
      {chairPositions.slice(0, chairs).map((c, i) => (
        <Chair key={i} position={c.p} rotation={c.r} color={chairColor} />
      ))}
      {decor && (
        <>
          <Cyl args={[0.06, 0.09, 0.26, 18]} position={[0, 0.9, 0]} color="#e9e4da" rough={0.35} />
          <Sph radius={0.11} position={[0, 1.1, 0]} scale={[1, 1.15, 1]} color="#4f9a63" flat />
          <Cyl args={[0.16, 0.1, 0.07, 24]} position={[0, 0.805, 0.28]} color="#1f4d3d" rough={0.4} />
          <Cyl args={[0.006, 0.006, 0.24, 8]} position={[0.36, 0.89, -0.12]} color="#d8b26a" rough={0.3} metal={0.8} />
          <Cyl args={[0.006, 0.006, 0.24, 8]} position={[0.36, 0.89, 0.12]} color="#d8b26a" rough={0.3} metal={0.8} />
          <Cyl args={[0.028, 0.03, 0.03, 14]} position={[0.36, 1.02, -0.12]} color="#fff3da" emissive="#ffd9a0" emissiveIntensity={1.4} />
          <Cyl args={[0.028, 0.03, 0.03, 14]} position={[0.36, 1.02, 0.12]} color="#fff3da" emissive="#ffd9a0" emissiveIntensity={1.4} />
        </>
      )}
    </group>
  )
}

/** Cama: cabecero en -Z, se extiende hacia +Z */
export function Bed({
  position = [0, 0, 0],
  rotation = 0,
  width = 2.0,
  length = 2.1,
  duvet = '#f3efe6',
  frame = '#d3c6b0',
  headboard = '#b6a58c',
  throwColor = '#2f6f5a',
  pillowAccent = '#d8b26a',
}) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <RBox size={[width + 0.16, 0.3, length + 0.1]} radius={0.05} position={[0, 0.21, 0.02]} color={frame} rough={0.9} />
      <RBox size={[width + 0.34, 1.2, 0.16]} radius={0.06} position={[0, 0.68, -length / 2 - 0.02]} color={headboard} rough={0.95} />
      <RBox size={[width, 0.27, length]} radius={0.08} position={[0, 0.5, 0.02]} color="#fbf8f2" rough={0.95} />
      {/* edredón */}
      <RBox size={[width + 0.08, 0.13, length * 0.64]} radius={0.06} position={[0, 0.63, length * 0.17]} color={duvet} rough={0.98} />
      <RBox size={[width + 0.1, 0.15, 0.46]} radius={0.06} position={[0, 0.655, length / 2 - 0.36]} color={throwColor} rough={1} />
      {/* almohadas */}
      {[-1, 1].map((s) => (
        <RBox key={s} size={[0.78, 0.17, 0.46]} radius={0.075} position={[s * 0.5, 0.69, -length / 2 + 0.34]} rotation={[-0.22, 0, 0]} color="#ffffff" rough={0.95} />
      ))}
      {[-1, 1].map((s) => (
        <RBox key={s} size={[0.5, 0.15, 0.3]} radius={0.07} position={[s * 0.4, 0.74, -length / 2 + 0.62]} rotation={[-0.35, 0, s * 0.08]} color={pillowAccent} rough={1} />
      ))}
    </group>
  )
}

export function Nightstand({ position = [0, 0, 0], rotation = 0, color = '#d8cab4', top = '#f1ece3', lamp = true }) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <RBox size={[0.52, 0.4, 0.42]} radius={0.03} position={[0, 0.24, 0]} color={color} rough={0.8} />
      <Box size={[0.54, 0.035, 0.45]} position={[0, 0.46, 0]} color={top} rough={0.4} />
      <Box size={[0.44, 0.012, 0.01]} position={[0, 0.3, 0.213]} color="#8c7d6b" rough={0.6} />
      <Sph radius={0.022} position={[0, 0.25, 0.22]} color="#d8b26a" rough={0.25} metal={0.9} detail={1} />
      {[-1, 1].map((s) => (
        <Cyl key={s} args={[0.022, 0.018, 0.08, 8]} position={[s * 0.2, 0.04, 0]} color="#3a2c20" rough={0.6} />
      ))}
      {lamp && (
        <>
          <Cyl args={[0.07, 0.09, 0.04, 18]} position={[0.08, 0.5, -0.02]} color="#c9a35a" rough={0.3} metal={0.8} />
          <Cyl args={[0.016, 0.016, 0.24, 10]} position={[0.08, 0.63, -0.02]} color="#c9a35a" rough={0.3} metal={0.8} />
          <Cyl args={[0.11, 0.15, 0.2, 20]} position={[0.08, 0.84, -0.02]} color="#fff1da" emissive="#ffd9a0" emissiveIntensity={0.85} rough={0.9} />
        </>
      )}
    </group>
  )
}

export function FloorLamp({ position = [0, 0, 0], height = 1.72, shade = '#fff0d8', base = '#c9a35a' }) {
  return (
    <group position={position}>
      <Cyl args={[0.17, 0.19, 0.03, 24]} position={[0, 0.015, 0]} color={base} rough={0.3} metal={0.85} />
      <Cyl args={[0.016, 0.016, height, 10]} position={[0, height / 2 + 0.02, 0]} color={base} rough={0.3} metal={0.85} />
      <Cyl args={[0.2, 0.28, 0.34, 24]} position={[0, height + 0.06, 0]} color={shade} emissive="#ffd9a0" emissiveIntensity={0.9} rough={0.9} />
    </group>
  )
}

/** Lámpara colgante: position = centro de la pantalla */
export function Pendant({ position = [0, 2.3, 0], drop = 0.8, radius = 0.2, color = '#f6e7cf', cord = '#1f1c19', metal = '#c9a35a', intensity = 1.2 }) {
  return (
    <group position={position}>
      <Cyl args={[0.008, 0.008, drop, 6]} position={[0, drop / 2 + 0.15, 0]} color={cord} rough={0.6} cast={false} />
      <Cyl args={[radius * 0.45, radius, radius * 1.05, 28]} position={[0, 0, 0]} color={color} emissive="#ffd9a0" emissiveIntensity={intensity} rough={0.85} />
      <Cyl args={[radius * 0.5, radius * 0.5, 0.02, 24]} position={[0, -radius * 0.55, 0]} color={metal} rough={0.3} metal={0.8} />
      <Sph radius={0.045} position={[0, -radius * 0.72, 0]} color="#fff6e2" emissive="#ffe0ae" emissiveIntensity={2.4} cast={false} />
    </group>
  )
}

export function Wardrobe({ position = [0, 0, 0], rotation = 0, size = [1.0, 2.6, 0.62], color = '#d9cdb8', doors = 2, handle = '#c9a35a' }) {
  const [w, h, d] = size
  const dw = w / doors
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <Box size={[w, h, d]} position={[0, h / 2, 0]} color="#b9ad9a" rough={0.85} />
      {Array.from({ length: doors }, (_, i) => (
        <group key={i}>
          <Box size={[dw - 0.025, h - 0.06, 0.03]} position={[-w / 2 + dw * (i + 0.5), h / 2, d / 2 + 0.012]} color={color} rough={0.7} />
          <Box size={[0.022, 0.5, 0.03]} position={[-w / 2 + dw * (i + 0.5) + (i % 2 === 0 ? dw * 0.32 : -dw * 0.32), h * 0.52, d / 2 + 0.04]} color={handle} rough={0.3} metal={0.8} />
        </group>
      ))}
    </group>
  )
}

export function Sideboard({ position = [0, 0, 0], rotation = 0, width = 2.0, height = 0.66, depth = 0.44, color = '#3b332c', top = '#d9cdb8' }) {
  const doors = 4
  const dw = (width - 0.12) / doors
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      {[-1, 1].map((sx) =>
        [-1, 1].map((sz) => (
          <Cyl key={`${sx}${sz}`} args={[0.018, 0.014, 0.14, 8]} position={[sx * (width / 2 - 0.1), 0.07, sz * (depth / 2 - 0.07)]} color="#c9a35a" rough={0.3} metal={0.8} />
        )),
      )}
      <RBox size={[width, height - 0.14, depth]} radius={0.025} position={[0, 0.14 + (height - 0.14) / 2, 0]} color={color} rough={0.6} />
      <Box size={[width + 0.03, 0.035, depth + 0.03]} position={[0, height + 0.01, 0]} color={top} rough={0.4} />
      {Array.from({ length: doors }, (_, i) => (
        <Box key={i} size={[dw - 0.02, height - 0.2, 0.02]} position={[-width / 2 + 0.06 + dw * (i + 0.5), 0.14 + (height - 0.14) / 2, depth / 2 + 0.008]} color={color} rough={0.55} />
      ))}
      <Cyl args={[0.07, 0.1, 0.24, 18]} position={[-width * 0.28, height + 0.16, 0]} color="#e9e2d6" rough={0.4} />
      <Sph radius={0.11} position={[-width * 0.28, height + 0.37, 0]} scale={[0.9, 1.25, 0.9]} color="#4f9a63" flat />
      {/* libros */}
      {[0, 1, 2].map((i) => (
        <Box key={i} size={[0.035, 0.2 + i * 0.025, 0.16]} position={[width * 0.22 + i * 0.05, height + 0.12, 0]} color={['#2f6f5a', '#d8b26a', '#e9e2d6'][i]} rough={0.85} />
      ))}
      <Sph radius={0.06} position={[width * 0.36, height + 0.09, 0.02]} color="#c9a35a" rough={0.25} metal={0.95} detail={2} />
    </group>
  )
}

/** Escritorio: frente hacia +Z (la persona se sienta en +Z mirando a -Z) */
export function Desk({ position = [0, 0, 0], rotation = 0, size = [1.4, 0.7], top = '#e9e2d6', leg = '#2b2724', monitor = true, screen = 0, lamp = true }) {
  const [w, d] = size
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <RBox size={[w, 0.045, d]} radius={0.015} position={[0, 0.74, 0]} color={top} rough={0.5} />
      {[-1, 1].map((s) => (
        <RBox key={s} size={[0.05, 0.72, d - 0.08]} radius={0.012} position={[s * (w / 2 - 0.08), 0.36, 0]} color={leg} rough={0.5} metal={0.3} />
      ))}
      <Box size={[w - 0.3, 0.04, 0.04]} position={[0, 0.62, -d / 2 + 0.1]} color={leg} rough={0.5} metal={0.3} />
      {monitor && (
        <>
          <Cyl args={[0.1, 0.12, 0.02, 18]} position={[0, 0.775, -d / 2 + 0.16]} color="#1a1c1e" rough={0.4} metal={0.5} />
          <Box size={[0.035, 0.2, 0.035]} position={[0, 0.87, -d / 2 + 0.16]} color="#1a1c1e" rough={0.4} metal={0.5} />
          <TV position={[0, 1.08, -d / 2 + 0.18]} rotation={[0.06, 0, 0]} width={0.68} variant={screen} />
          <Box size={[0.38, 0.015, 0.13]} position={[0, 0.77, -0.02]} color="#e6e2da" rough={0.6} />
          <RBox size={[0.065, 0.025, 0.11]} radius={0.012} position={[0.3, 0.775, -0.02]} color="#f2efe9" rough={0.5} />
        </>
      )}
      {lamp && (
        <>
          <Cyl args={[0.06, 0.07, 0.02, 16]} position={[-w / 2 + 0.2, 0.77, -d / 2 + 0.16]} color="#c9a35a" rough={0.3} metal={0.85} />
          <Cyl args={[0.008, 0.008, 0.3, 8]} position={[-w / 2 + 0.2, 0.92, -d / 2 + 0.16]} color="#c9a35a" rough={0.3} metal={0.85} />
          <Cyl args={[0.035, 0.06, 0.09, 16]} position={[-w / 2 + 0.21, 1.08, -d / 2 + 0.17]} color="#fff1da" emissive="#ffd9a0" emissiveIntensity={1.3} rough={0.8} />
        </>
      )}
      <Cyl args={[0.036, 0.042, 0.1, 14]} position={[w / 2 - 0.2, 0.815, 0.08]} color="#2fbf8f" rough={0.4} />
    </group>
  )
}

export function OfficeChair({ position = [0, 0, 0], rotation = 0, color = '#2e3a37', accent = '#2fbf8f' }) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      {[0, 1, 2, 3, 4].map((i) => {
        const a = (i / 5) * Math.PI * 2
        return (
          <group key={i} rotation={[0, a, 0]}>
            <Box size={[0.05, 0.035, 0.28]} position={[0, 0.07, 0.14]} color="#1c1e20" rough={0.4} metal={0.5} />
            <Cyl args={[0.032, 0.032, 0.045, 10]} position={[0, 0.035, 0.27]} rotation={[0, 0, Math.PI / 2]} color="#101214" rough={0.6} />
          </group>
        )
      })}
      <Cyl args={[0.035, 0.045, 0.34, 12]} position={[0, 0.24, 0]} color="#3a3d40" rough={0.35} metal={0.7} />
      <RBox size={[0.5, 0.09, 0.48]} radius={0.04} position={[0, 0.46, 0]} color={color} rough={0.85} />
      <RBox size={[0.46, 0.52, 0.07]} radius={0.05} position={[0, 0.84, -0.24]} rotation={[-0.1, 0, 0]} color={color} rough={0.85} />
      <RBox size={[0.44, 0.07, 0.05]} radius={0.03} position={[0, 1.1, -0.27]} rotation={[-0.1, 0, 0]} color={accent} rough={0.8} />
      {[-1, 1].map((s) => (
        <group key={s}>
          <Box size={[0.04, 0.2, 0.04]} position={[s * 0.27, 0.6, -0.02]} color="#1c1e20" rough={0.4} metal={0.4} />
          <RBox size={[0.06, 0.04, 0.26]} radius={0.015} position={[s * 0.27, 0.71, 0.02]} color="#1c1e20" rough={0.5} />
        </group>
      ))}
    </group>
  )
}

/** Reposera: cabecera en -Z, pies en +Z */
export function Lounger({ position = [0, 0, 0], rotation = 0, cushion = '#f3eee4', frame = '#8b6a48', towel = '#2f8f78' }) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <Box size={[0.74, 0.09, 1.72]} position={[0, 0.3, 0]} color={frame} rough={0.7} />
      {[-1, 1].map((sx) =>
        [-0.65, 0.7].map((z) => (
          <Box key={`${sx}${z}`} size={[0.06, 0.27, 0.06]} position={[sx * 0.32, 0.135, z]} color={frame} rough={0.7} />
        )),
      )}
      <RBox size={[0.68, 0.1, 1.22]} radius={0.045} position={[0, 0.4, 0.24]} color={cushion} rough={0.95} />
      <RBox size={[0.68, 0.1, 0.82]} radius={0.045} position={[0, 0.6, -0.52]} rotation={[-0.62, 0, 0]} color={cushion} rough={0.95} />
      <RBox size={[0.3, 0.05, 0.34]} radius={0.02} position={[0.1, 0.47, 0.5]} color={towel} rough={1} />
      <RBox size={[0.52, 0.12, 0.2]} radius={0.055} position={[0, 0.86, -0.75]} rotation={[-0.62, 0, 0]} color="#ffffff" rough={0.95} />
    </group>
  )
}

export function Umbrella({ position = [0, 0, 0], fabric = '#f1e9d8', pole = '#d9d2c5', height = 2.5, radius = 1.45, rot = 0.4 }) {
  return (
    <group position={position}>
      <Cyl args={[0.35, 0.38, 0.08, 20]} position={[0, 0.04, 0]} color="#cfc8bb" rough={0.8} />
      <Cyl args={[0.03, 0.035, height, 10]} position={[0, height / 2, 0]} color={pole} rough={0.5} />
      <Cone args={[radius, 0.52, 10]} position={[0, height - 0.12, 0]} rotation={[0, rot, 0]} color={fabric} rough={0.9} />
    </group>
  )
}

export function Daybed({ position = [0, 0, 0], rotation = 0, color = '#efe9dd', frame = '#8b6a48', accent = '#2f6f5a' }) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <RBox size={[2.2, 0.24, 1.9]} radius={0.04} position={[0, 0.22, 0]} color={frame} rough={0.7} />
      <RBox size={[2.1, 0.22, 1.8]} radius={0.08} position={[0, 0.44, 0]} color="#fbf8f2" rough={0.95} />
      <RBox size={[2.1, 0.12, 1.15]} radius={0.06} position={[0, 0.58, 0.3]} color={color} rough={0.95} />
      <RBox size={[2.1, 0.5, 0.18]} radius={0.08} position={[0, 0.7, -0.84]} color={color} rough={0.95} />
      {[-0.65, -0.2, 0.25, 0.7].map((x, i) => (
        <RBox key={i} size={[0.42, 0.42, 0.16]} radius={0.07} position={[x, 0.8, -0.6]} rotation={[-0.3, i % 2 ? 0.2 : -0.2, 0]} color={[accent, '#d8b26a', '#e9e2d6', accent][i]} rough={1} />
      ))}
      {[-1, 1].map((sx) =>
        [-1, 1].map((sz) => (
          <Box key={`${sx}${sz}`} size={[0.08, 0.1, 0.08]} position={[sx * 1.02, 0.06, sz * 0.86]} color={frame} rough={0.7} />
        )),
      )}
    </group>
  )
}

/** Cabina insonorizada: frente acristalada hacia +Z */
export function PhoneBooth({ position = [0, 0, 0], rotation = 0, color = '#8b6a48', glass = '#8fd3c8', free = true }) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <RBox size={[1.25, 2.3, 1.08]} radius={0.05} position={[0, 1.15, 0]} color={color} rough={0.7} />
      <Box size={[0.9, 0.03, 0.78]} position={[0, 0.03, 0]} color="#2c2a27" rough={0.8} />
      {/* ventana frontal */}
      <RBox size={[0.86, 1.5, 0.05]} radius={0.02} position={[0, 1.42, 0.53]} color="#2c2c2b" rough={0.4} metal={0.4} />
      <Glass size={[0.76, 1.38, 0.04]} position={[0, 1.42, 0.56]} color={glass} opacity={0.3} />
      {/* luz de estado */}
      <Box size={[0.34, 0.06, 0.03]} position={[0, 2.28, 0.55]} color={free ? '#8ef2cf' : '#ff8a6b'} emissive={free ? '#2fbf8f' : '#ff6b4a'} emissiveIntensity={2} rough={0.4} cast={false} />
      {/* escritorio interior + luz */}
      <Box size={[0.9, 0.045, 0.36]} position={[0, 1.02, 0.26]} color="#d9cbb4" rough={0.6} />
      <Box size={[0.78, 0.03, 0.05]} position={[0, 2.18, 0.2]} color="#fff0d6" emissive="#ffd9a0" emissiveIntensity={1.8} cast={false} />
      {/* tirador */}
      <Box size={[0.03, 0.26, 0.04]} position={[0.42, 1.05, 0.57]} color="#d8b26a" rough={0.3} metal={0.85} />
    </group>
  )
}

/** Cinta de correr: pantalla en -Z, se corre mirando a -Z */
export function Treadmill({ position = [0, 0, 0], rotation = 0, screen = 0 }) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <RBox size={[0.86, 0.16, 1.9]} radius={0.04} position={[0, 0.12, 0]} color="#2a2d30" rough={0.5} metal={0.35} />
      <RBox size={[0.6, 0.04, 1.62]} radius={0.015} position={[0, 0.215, 0.08]} color="#121416" rough={0.85} />
      {[-1, 1].map((s) => (
        <Box key={s} size={[0.07, 0.025, 1.5]} position={[s * 0.365, 0.225, 0.08]} color="#c9ccd0" rough={0.4} metal={0.6} />
      ))}
      {[-1, 1].map((s) => (
        <Cyl key={s} args={[0.035, 0.04, 1.28, 10]} position={[s * 0.36, 0.8, -0.74]} rotation={[-0.14, 0, 0]} color="#2f3337" rough={0.35} metal={0.5} />
      ))}
      <Box size={[0.72, 0.05, 0.05]} position={[0, 1.2, -0.65]} color="#2f3337" rough={0.35} metal={0.5} />
      <RBox size={[0.82, 0.44, 0.09]} radius={0.03} position={[0, 1.36, -0.78]} rotation={[0.42, 0, 0]} color="#1c1f22" rough={0.35} metal={0.4} />
      <TV position={[0, 1.37, -0.725]} rotation={[0.42, 0, 0]} width={0.66} variant={screen} />
    </group>
  )
}
