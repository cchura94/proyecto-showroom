import { Box, Briefcase, Building2, DoorOpen, Dumbbell, Laptop, Sofa, Sparkles, Sunset, Waves } from 'lucide-react'

const zoneIcons = {
  maqueta: Box,
  door: DoorOpen,
  sofa: Sofa,
  piscina: Waves,
  gimnasio: Dumbbell,
  coworking: Laptop,
  penthouse: Sunset,
  oficinas: Briefcase,
}

const amenityIcons = {
  waves: Waves,
  dumbbell: Dumbbell,
  laptop: Laptop,
  sunset: Sunset,
  door: DoorOpen,
  sparkles: Sparkles,
}

export function ZoneIcon({ name, ...props }) {
  const Icon = zoneIcons[name] || Building2
  return <Icon aria-hidden="true" {...props} />
}

export function AmenityIcon({ name, ...props }) {
  const Icon = amenityIcons[name] || Sparkles
  return <Icon aria-hidden="true" {...props} />
}
