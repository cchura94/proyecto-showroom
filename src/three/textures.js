import * as THREE from 'three'

// ---------------------------------------------------------------------------
//  Texturas procedurales dibujadas en canvas (sin archivos externos)
// ---------------------------------------------------------------------------

const cache = new Map()

function cached(key, factory) {
  if (!cache.has(key)) cache.set(key, factory())
  return cache.get(key)
}

function makeRng(seed) {
  let s = seed % 2147483647
  if (s <= 0) s += 2147483646
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

function finish(canvas, { repeat = false } = {}) {
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 8
  if (repeat) {
    tex.wrapS = THREE.RepeatWrapping
    tex.wrapT = THREE.RepeatWrapping
  }
  tex.needsUpdate = true
  return tex
}

/**
 * Fachada de edificio: grilla de ventanas con algunas encendidas.
 * Se usa como map + emissiveMap (de noche las ventanas "iluminadas" brillan).
 */
export function windowTexture(opts = {}) {
  const o = {
    cols: 8,
    rows: 30,
    frame: '#1b2728',
    glass: ['#39616d', '#4b7f8a', '#2c4c58', '#5f98a1', '#7fb4ba'],
    lit: ['#ffd79a', '#ffe6bd', '#ffc978'],
    litRatio: 0.24,
    seed: 7,
    gap: 0.2,
    ...opts,
  }
  const key = `win:${JSON.stringify(o)}`
  return cached(key, () => {
    const cw = 24
    const ch = 34
    const W = o.cols * cw
    const H = o.rows * ch
    const canvas = document.createElement('canvas')
    canvas.width = W
    canvas.height = H
    const ctx = canvas.getContext('2d')
    const rnd = makeRng(o.seed)
    ctx.fillStyle = o.frame
    ctx.fillRect(0, 0, W, H)
    const gx = cw * o.gap * 0.5
    const gy = ch * o.gap * 0.42

    for (let r = 0; r < o.rows; r++) {
      // Encendido por planta (algunas plantas más activas que otras)
      const floorEnergy = 0.45 + rnd() * 1.1
      for (let c = 0; c < o.cols; c++) {
        const x = c * cw + gx
        const y = r * ch + gy
        const w = cw - gx * 2
        const h = ch - gy * 2
        const rv = rnd()
        if (rv < o.litRatio * floorEnergy) {
          const col = o.lit[Math.floor(rnd() * o.lit.length)]
          const g = ctx.createLinearGradient(0, y, 0, y + h)
          g.addColorStop(0, col)
          g.addColorStop(1, '#c98f4e')
          ctx.fillStyle = g
          ctx.fillRect(x, y, w, h)
          // silueta interior
          if (rnd() < 0.55) {
            ctx.fillStyle = 'rgba(40,25,10,0.35)'
            const bw = w * (0.25 + rnd() * 0.35)
            ctx.fillRect(x + rnd() * (w - bw), y + h * 0.55, bw, h * 0.45)
          }
        } else {
          const col = o.glass[Math.floor(rnd() * o.glass.length)]
          const g = ctx.createLinearGradient(0, y, 0, y + h)
          g.addColorStop(0, col)
          g.addColorStop(1, o.frame)
          ctx.fillStyle = g
          ctx.fillRect(x, y, w, h)
          if (rnd() < 0.16) {
            ctx.fillStyle = 'rgba(255,255,255,0.22)'
            ctx.fillRect(x, y, w, h * (0.15 + rnd() * 0.3))
          }
        }
        // montante horizontal
        ctx.fillStyle = 'rgba(12,18,18,0.55)'
        ctx.fillRect(x, y + h * 0.5 - 0.7, w, 1.4)
      }
      // losa
      ctx.fillStyle = 'rgba(255,255,255,0.07)'
      ctx.fillRect(0, r * ch, W, 2)
    }
    return finish(canvas)
  })
}

/**
 * Texto para carteles 3D. Devuelve textura + relación de aspecto.
 */
export function signTexture(opts = {}) {
  const o = {
    text: 'GREEN TOWER',
    color: '#f4efe4',
    weight: 700,
    fontSize: 140,
    spacing: 10,
    font: '"Manrope", "Trebuchet MS", Arial, sans-serif',
    bg: null,
    padX: 20,
    padY: 18,
    stroke: null,
    strokeWidth: 0,
    sub: null,
    subColor: '#2fbf8f',
    subSize: 40,
    subSpacing: 8,
    ...opts,
  }
  const key = `sign:${JSON.stringify(o)}`
  return cached(key, () => {
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')
    const font = `${o.weight} ${o.fontSize}px ${o.font}`
    ctx.font = font
    const chars = [...o.text]
    const widths = chars.map((ch) => ctx.measureText(ch).width)
    const textW = widths.reduce((a, b) => a + b, 0) + o.spacing * (chars.length - 1)
    let subW = 0
    if (o.sub) {
      ctx.font = `600 ${o.subSize}px ${o.font}`
      const sChars = [...o.sub]
      subW = sChars.reduce((a, ch) => a + ctx.measureText(ch).width + o.subSpacing, 0) - o.subSpacing
    }
    const contentW = Math.max(textW, subW)
    const lineH = o.fontSize * 1.04
    const subH = o.sub ? o.subSize * 1.5 : 0
    const W = Math.ceil(contentW + o.padX * 2)
    const H = Math.ceil(lineH + subH + o.padY * 2)
    canvas.width = W
    canvas.height = H

    if (o.bg) {
      ctx.fillStyle = o.bg
      ctx.fillRect(0, 0, W, H)
    }
    // texto principal
    ctx.font = font
    ctx.textBaseline = 'middle'
    ctx.textAlign = 'left'
    if (o.stroke && o.strokeWidth > 0) {
      ctx.lineJoin = 'round'
      ctx.lineWidth = o.strokeWidth
      ctx.strokeStyle = o.stroke
    }
    ctx.fillStyle = o.color
    let x = (W - textW) / 2
    const y = o.padY + lineH / 2
    chars.forEach((ch, i) => {
      if (o.stroke && o.strokeWidth > 0) ctx.strokeText(ch, x, y)
      ctx.fillText(ch, x, y)
      x += widths[i] + o.spacing
    })
    // subtítulo
    if (o.sub) {
      ctx.font = `600 ${o.subSize}px ${o.font}`
      ctx.fillStyle = o.subColor
      let sx = (W - subW) / 2
      const sy = o.padY + lineH + o.subSize * 0.55
      ;[...o.sub].forEach((ch) => {
        ctx.fillText(ch, sx, sy)
        sx += ctx.measureText(ch).width + o.subSpacing
      })
    }
    const tex = finish(canvas)
    const aspect = W / H
    return { texture: tex, aspect }
  })
}

/**
 * Lámina abstracta para cuadros / pantallas.
 */
export function artTexture(opts = {}) {
  const fallback = ['#0f2b22', '#2fbf8f', '#d8b26a', '#f4efe4', '#1f6f5c']
  const o = {
    seed: opts.seed ?? 1,
    palette: Array.isArray(opts.palette) && opts.palette.length >= 4 ? opts.palette : fallback,
  }
  const key = `art:${JSON.stringify(o)}`
  return cached(key, () => {
    const W = 480
    const H = 600
    const canvas = document.createElement('canvas')
    canvas.width = W
    canvas.height = H
    const ctx = canvas.getContext('2d')
    const rnd = makeRng(o.seed * 13 + 5)
    const g = ctx.createLinearGradient(0, 0, W, H)
    g.addColorStop(0, o.palette[0])
    g.addColorStop(1, o.palette[1])
    ctx.fillStyle = g
    ctx.fillRect(0, 0, W, H)
    for (let i = 0; i < 5; i++) {
      ctx.globalAlpha = 0.55 + rnd() * 0.35
      ctx.fillStyle = o.palette[Math.floor(rnd() * o.palette.length)]
      const t = rnd()
      if (t < 0.45) {
        ctx.beginPath()
        ctx.arc(rnd() * W, rnd() * H, 50 + rnd() * 150, 0, Math.PI * 2)
        ctx.fill()
      } else if (t < 0.8) {
        ctx.beginPath()
        ctx.ellipse(rnd() * W, rnd() * H, 80 + rnd() * 160, 30 + rnd() * 70, rnd() * Math.PI, 0, Math.PI * 2)
        ctx.fill()
      } else {
        ctx.fillRect(rnd() * W * 0.7, rnd() * H * 0.7, 80 + rnd() * 180, 20 + rnd() * 60)
      }
    }
    ctx.globalAlpha = 0.9
    ctx.strokeStyle = o.palette[3]
    ctx.lineWidth = 5
    ctx.beginPath()
    ctx.arc(W * 0.52, H * 0.46, 120, rnd() * 2, rnd() * 2 + 2.2)
    ctx.stroke()
    ctx.globalAlpha = 1
    return finish(canvas)
  })
}

/**
 * Pantalla de TV / monitor encendida (degradado con reflejo).
 */
export function screenTexture(variant = 0) {
  return cached(`screen:${variant}`, () => {
    const W = 512
    const H = 288
    const canvas = document.createElement('canvas')
    canvas.width = W
    canvas.height = H
    const ctx = canvas.getContext('2d')
    const sets = [
      ['#0b1d2a', '#1f4f63', '#36c39a'],
      ['#101624', '#263b6b', '#d8b26a'],
      ['#1b1230', '#4a2a6b', '#ff9f6b'],
    ]
    const [a, b, c] = sets[variant % sets.length]
    const g = ctx.createLinearGradient(0, 0, W, H)
    g.addColorStop(0, a)
    g.addColorStop(0.6, b)
    g.addColorStop(1, c)
    ctx.fillStyle = g
    ctx.fillRect(0, 0, W, H)
    // horizonte / montañas estilizadas
    ctx.fillStyle = 'rgba(0,0,0,0.35)'
    ctx.beginPath()
    ctx.moveTo(0, H)
    ctx.lineTo(0, H * 0.62)
    ctx.quadraticCurveTo(W * 0.2, H * 0.35, W * 0.38, H * 0.6)
    ctx.quadraticCurveTo(W * 0.55, H * 0.42, W * 0.72, H * 0.66)
    ctx.quadraticCurveTo(W * 0.86, H * 0.5, W, H * 0.58)
    ctx.lineTo(W, H)
    ctx.closePath()
    ctx.fill()
    ctx.fillStyle = 'rgba(255,255,255,0.85)'
    ctx.beginPath()
    ctx.arc(W * 0.72, H * 0.32, 26, 0, Math.PI * 2)
    ctx.fill()
    return finish(canvas)
  })
}

/**
 * Cielo / gradiente radial para fondos de láminas decorativas.
 */
export function softGradientTexture(colors = ['#ffffff', '#e8e2d6']) {
  return cached(`soft:${colors.join(',')}`, () => {
    const canvas = document.createElement('canvas')
    canvas.width = 256
    canvas.height = 256
    const ctx = canvas.getContext('2d')
    const g = ctx.createLinearGradient(0, 0, 0, 256)
    g.addColorStop(0, colors[0])
    g.addColorStop(1, colors[1])
    ctx.fillStyle = g
    ctx.fillRect(0, 0, 256, 256)
    return finish(canvas)
  })
}
