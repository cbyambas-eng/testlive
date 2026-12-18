/*
 * Bead catalog and canvas drawing for BeadToy.
 * Bead colors are artwork, like the petal and orb art, so they live here rather than in tokens.css.
 * len is the size along the thread and th the size across it, in px at scale 1.
 */

export const BEADS = [
  { id: 'pearl', name: 'cream pearl', shape: 'round', len: 18, th: 18, c: '#efe6d2', gloss: 0.9 },
  { id: 'sage', name: 'sage glass', shape: 'round', len: 16, th: 16, c: '#9cb68f', gloss: 0.8 },
  { id: 'moss', name: 'moss', shape: 'round', len: 22, th: 22, c: '#5e7853', gloss: 0.5 },
  { id: 'clay', name: 'maroon clay', shape: 'round', len: 24, th: 24, c: '#8a5a55', gloss: 0.25 },
  { id: 'disc', name: 'olive disc', shape: 'disc', len: 8, th: 24, c: '#a19a6d', gloss: 0.4 },
  { id: 'seed', name: 'gold seed', shape: 'round', len: 10, th: 10, c: '#d9b86a', gloss: 0.9 },
  { id: 'tube', name: 'cream tube', shape: 'tube', len: 28, th: 11, c: '#e3d6bb', gloss: 0.4, dots: true },
  { id: 'stip', name: 'stipple bead', shape: 'round', len: 24, th: 24, c: '#2e2c2a', gloss: 0.3, dots: true },
  { id: 'hema', name: 'hematite', shape: 'round', len: 18, th: 18, c: '#6c7075', metal: true },
  { id: 'steel', name: 'steel spacer', shape: 'disc', len: 7, th: 20, c: '#a9adb2', metal: true },
  { id: 'onyx', name: 'matte onyx', shape: 'round', len: 22, th: 22, c: '#232425', gloss: 0.15 },
  { id: 'wood', name: 'walnut wood', shape: 'round', len: 20, th: 20, c: '#6b4a33', gloss: 0.1, grain: true },
  { id: 'drop', name: 'teardrop stone', shape: 'pendant', len: 10, th: 10, c: '#3d4044', gloss: 0.8 },
]

export const BEAD_BY_ID = Object.fromEntries(BEADS.map((bead) => [bead.id, bead]))

/* thread and findings, drawn on the canvas */
export const THREAD = 'rgba(232, 226, 212, 0.9)'
const FINDING = '#9da1a6'
export const CRIMP = '#c9a85c'

export function shade(hex, amount) {
  const n = parseInt(hex.slice(1), 16)
  const toward = amount < 0 ? 0 : 255
  const p = Math.abs(amount)
  const mix = (v) => Math.round(v + (toward - v) * p)
  return `rgb(${mix(n >> 16)},${mix((n >> 8) & 255)},${mix(n & 255)})`
}

function seeded(seed) {
  let s = seed % 2147483647 || 1
  return () => {
    s = (s * 16807) % 2147483647
    return s / 2147483647
  }
}

export const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

function drawPendant(c, bead, x, y, swing, k, alpha) {
  c.save()
  c.translate(x, y)
  c.globalAlpha = alpha
  c.strokeStyle = FINDING
  c.lineWidth = 1.8 * k
  c.beginPath()
  c.arc(0, 0, 4 * k, 0, Math.PI * 2)
  c.stroke()
  c.rotate(swing)
  c.translate(0, 5 * k)
  const w = 7.5 * k
  const h = 20 * k
  c.beginPath()
  c.moveTo(0, 0)
  c.bezierCurveTo(w * 0.35, h * 0.25, w * 1.05, h * 0.5, w, h * 0.72)
  c.arc(0, h * 0.72, w, 0, Math.PI)
  c.bezierCurveTo(-w * 1.05, h * 0.5, -w * 0.35, h * 0.25, 0, 0)
  c.closePath()
  const g = c.createLinearGradient(-w, 0, w, h)
  g.addColorStop(0, shade(bead.c, 0.4))
  g.addColorStop(0.45, bead.c)
  g.addColorStop(1, shade(bead.c, -0.55))
  c.fillStyle = g
  c.fill()
  c.save()
  c.clip()
  c.strokeStyle = 'rgba(255,255,255,.12)'
  c.lineWidth = 0.8 * k
  c.beginPath()
  c.moveTo(0, h * 0.15)
  c.lineTo(-w * 0.5, h * 0.75)
  c.moveTo(0, h * 0.15)
  c.lineTo(w * 0.5, h * 0.8)
  c.stroke()
  c.restore()
  c.beginPath()
  c.ellipse(-w * 0.38, h * 0.55, w * 0.18, h * 0.16, 0.25, 0, Math.PI * 2)
  c.fillStyle = 'rgba(255,255,255,.55)'
  c.fill()
  c.fillStyle = FINDING
  c.beginPath()
  c.arc(0, 0, 1.8 * k, 0, Math.PI * 2)
  c.fill()
  c.restore()
}

/* one bead at (x, y), turned to the thread's angle; k scales it */
export function drawBead(c, bead, x, y, angle, k, alpha = 1, swing = 0) {
  if (bead.shape === 'pendant') {
    drawPendant(c, bead, x, y, swing, k, alpha)
    return
  }
  const l = (bead.len * k) / 2
  const h = (bead.th * k) / 2
  c.save()
  c.translate(x, y)
  c.rotate(angle)
  c.globalAlpha = alpha
  c.beginPath()
  if (bead.shape === 'round') c.arc(0, 0, l, 0, Math.PI * 2)
  else if (bead.shape === 'disc') c.ellipse(0, 0, l, h, 0, 0, Math.PI * 2)
  else c.roundRect(-l, -h, l * 2, h * 2, h * 0.9)
  const r = Math.max(l, h)
  let fill
  if (bead.metal) {
    fill = c.createLinearGradient(-l, -h, l * 0.6, h)
    fill.addColorStop(0, shade(bead.c, 0.75))
    fill.addColorStop(0.28, shade(bead.c, 0.25))
    fill.addColorStop(0.55, shade(bead.c, -0.35))
    fill.addColorStop(0.8, shade(bead.c, -0.1))
    fill.addColorStop(1, shade(bead.c, 0.35))
  } else {
    fill = c.createRadialGradient(-r * 0.35, -r * 0.4, r * 0.05, 0, 0, r * 1.15)
    fill.addColorStop(0, shade(bead.c, 0.45 * (bead.gloss || 0) + 0.1))
    fill.addColorStop(0.5, bead.c)
    fill.addColorStop(1, shade(bead.c, -0.45))
  }
  c.fillStyle = fill
  c.fill()
  if (bead.grain) {
    c.save()
    c.clip()
    c.strokeStyle = 'rgba(30,18,10,.35)'
    c.lineWidth = 0.8 * k
    for (let i = -3; i <= 3; i += 1) {
      c.beginPath()
      c.ellipse(0, i * l * 0.3, l * 1.4, l * 0.22, 0, 0, Math.PI * 2)
      c.stroke()
    }
    c.restore()
  }
  if (bead.metal) {
    c.beginPath()
    c.ellipse(-l * 0.3, -h * 0.42, Math.max(1, l * 0.32), Math.max(1, h * 0.12), -0.6, 0, Math.PI * 2)
    c.fillStyle = 'rgba(255,255,255,.85)'
    c.fill()
  }
  if (bead.dots) {
    c.save()
    c.clip()
    const rand = seeded(bead.len * 97 + bead.th)
    c.fillStyle = bead.id === 'stip' ? 'rgba(239,230,210,.75)' : 'rgba(70,60,45,.35)'
    for (let i = 0; i < 70; i += 1) {
      const px = (rand() * 2 - 1) * l
      const py = (rand() * 2 - 1) * h
      const d = Math.hypot(px / l, py / h)
      if (d < 1 && rand() > d * 0.6) {
        c.beginPath()
        c.arc(px, py, 0.55 * k + rand() * 0.5 * k, 0, Math.PI * 2)
        c.fill()
      }
    }
    c.restore()
  }
  if (!bead.metal && bead.gloss > 0.3) {
    c.beginPath()
    c.ellipse(-l * 0.35, -h * 0.45, Math.max(1, l * 0.22), Math.max(1, h * 0.14), -0.5, 0, Math.PI * 2)
    c.fillStyle = `rgba(255,255,255,${0.55 * bead.gloss})`
    c.fill()
  }
  c.restore()
}

/* a bead centered in a square swatch canvas for the tray */
export function drawSwatch(canvas, bead) {
  const c = canvas.getContext('2d')
  const size = canvas.width
  c.clearRect(0, 0, size, size)
  if (bead.shape === 'pendant') drawBead(c, bead, size / 2, size * 0.125, 0, size / 43)
  else {
    const k = Math.min(size * 0.03, (size * 0.55) / Math.max(bead.len, bead.th))
    drawBead(c, bead, size / 2, size / 2, bead.shape === 'round' ? 0 : Math.PI / 2, k)
  }
}
