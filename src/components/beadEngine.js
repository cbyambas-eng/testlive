import { BEAD_BY_ID, CRIMP, THREAD, drawBead, easeInOut } from './beads.js'

/*
 * The thread, the beads on it and the tie-off, drawn on one canvas.
 *
 * The thread is a verlet rope pinned at both ends. Beads ride along it by arc length,
 * slide toward the lowest point under gravity and push against their neighbours.
 *
 * Two ways to hold the thread:
 * - hands: two photos reach in from the sides and the thread loops over a fingertip on each.
 *   Each hand is { src, width, height, tip: [x, y], radius, arc?: [from, to] } in the photo's own pixels.
 * - no hands: the thread comes in from both edges of the stage and dips in the middle.
 */

const GRAVITY = 1500
const END = 10
const FLY_SECONDS = 0.5
const TIE_SECONDS = 1.3
const LOOP_ARC = [Math.PI - 0.5, 2 * Math.PI + 0.5]

function makeRope(a, b, count, slack, sag) {
  const span = Math.hypot(b.x - a.x, b.y - a.y)
  const length = span * slack
  const pts = []
  for (let i = 0; i < count; i += 1) {
    const u = i / (count - 1)
    const x = a.x + (b.x - a.x) * u
    const y = a.y + (b.y - a.y) * u + Math.sin(u * Math.PI) * sag
    pts.push({ x, y, px: x, py: y, im: 1 })
  }
  return { pts, n: count, rest: length / (count - 1), L: length }
}

function stepRope(rope, a, b, dt) {
  const p = rope.pts
  for (const q of p) {
    const vx = (q.x - q.px) * 0.993
    const vy = (q.y - q.py) * 0.993
    q.px = q.x
    q.py = q.y
    q.x += vx
    q.y += vy + GRAVITY * dt * dt
  }
  for (let it = 0; it < 24; it += 1) {
    p[0].x = a.x
    p[0].y = a.y
    p[rope.n - 1].x = b.x
    p[rope.n - 1].y = b.y
    for (let i = 0; i < rope.n - 1; i += 1) {
      const s = p[i]
      const e = p[i + 1]
      const dx = e.x - s.x
      const dy = e.y - s.y
      const d = Math.hypot(dx, dy) || 1
      const diff = (d - rope.rest) / d
      const ws = i === 0 ? 0 : s.im
      const we = i + 1 === rope.n - 1 ? 0 : e.im
      const sum = ws + we
      if (!sum) continue
      s.x += (dx * diff * ws) / sum
      s.y += (dy * diff * ws) / sum
      e.x -= (dx * diff * we) / sum
      e.y -= (dy * diff * we) / sum
    }
  }
}

function lerpAngle(a, b, t) {
  const d = ((((b - a + Math.PI) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI)) - Math.PI
  return a + d * t
}

export function createBeadEngine({ stage, canvas, hands, reduce, onChange }) {
  const ctx = canvas.getContext('2d')
  const held = hands ? hands.map((hand, i) => {
    const img = new Image()
    img.src = hand.src
    return { ...hand, img, side: i === 0 ? -1 : 1 }
  }) : null

  let W = 0
  let H = 0
  let DPR = 1
  let K = 1
  let mid = null
  let tailL = null
  let tailR = null
  let startS = END
  let endS = END
  let beads = []
  let flying = []
  let tied = null
  let order = 0
  let time = 0
  let posed = []
  let raf = 0
  let last = 0
  let running = false

  /* where each hand sits; the arms run off the stage edges */
  const poseHands = () => {
    if (!held) return
    const phone = W < 600
    const [left, right] = held
    const sc = phone ? Math.min(0.62, (W * 0.56) / left.width) : Math.min(1.3, Math.max(0.55, (W * 0.44) / left.width))
    const off = phone ? W * 0.18 : 0
    posed = [
      { ...left, sc, x: -off, y: H * (phone ? 0.56 : 0.6) - left.tip[1] * sc },
      { ...right, sc, x: W - right.width * sc + off, y: H * (phone ? 0.44 : 0.48) - right.tip[1] * sc },
    ]
  }

  /* the loop of thread around a fingertip */
  const loop = (hand, shift = 0) => {
    const cx = hand.x + hand.tip[0] * hand.sc + shift * hand.side
    const cy = hand.y + hand.tip[1] * hand.sc
    const r = hand.radius * hand.sc
    const [from, to] = hand.arc ?? LOOP_ARC
    const pts = []
    for (let i = 0; i <= 18; i += 1) {
      const a = from + ((to - from) * i) / 18
      pts.push({ x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r })
    }
    return pts
  }

  const pins = () => {
    if (!held) return { a: { x: -24, y: H * 0.34 }, b: { x: W + 24, y: H * 0.26 } }
    const l = loop(posed[0])
    const r = loop(posed[1])
    return {
      a: l[l.length - 1],
      b: r[0],
      tailA: l[0],
      tailB: r[r.length - 1],
      offA: { x: -30, y: l[0].y + H * 0.08 },
      offB: { x: W + 30, y: r[r.length - 1].y + H * 0.2 },
    }
  }

  const initRopes = () => {
    const P = pins()
    const span = Math.hypot(P.b.x - P.a.x, P.b.y - P.a.y)
    const room = H - Math.max(P.a.y, P.b.y) - 34 * K
    const sag = Math.max(28, Math.min(span * 0.22, room * 0.62))
    mid = makeRope(P.a, P.b, 40, 1 + (8 * sag * sag) / (3 * span * span), sag)
    if (held) {
      tailL = makeRope(P.offA, P.tailA, 18, 1.04, 14)
      tailR = makeRope(P.tailB, P.offB, 22, 1.13, 44)
      startS = END
      endS = mid.L - END
    } else {
      /* beads only live on the part of the thread that is on the stage */
      const first = Math.max(0, mid.pts.findIndex((p) => p.x >= W * 0.1))
      const fromEnd = Math.max(0, [...mid.pts].reverse().findIndex((p) => p.x <= W * 0.9))
      startS = first * mid.rest
      endS = (mid.n - 1 - fromEnd) * mid.rest
    }
  }

  const at = (s) => {
    const f = Math.max(0, Math.min(mid.n - 1.001, s / mid.rest))
    const i = Math.floor(f)
    const t = f - i
    const a = mid.pts[i]
    const b = mid.pts[i + 1]
    const dx = b.x - a.x
    const dy = b.y - a.y
    const d = Math.hypot(dx, dy) || 1
    return { x: a.x + dx * t, y: a.y + dy * t, tx: dx / d, ty: dy / d }
  }

  const pluck = (x, y, force) => {
    if (reduce) return
    for (const n of mid.pts) {
      const d = Math.hypot(n.x - x, n.y - y)
      if (d < 90) n.py -= force * (1 - d / 90)
    }
  }

  const step = (dt) => {
    const P = pins()
    mid.pts.forEach((n) => { n.im = 1 })
    beads.forEach((b) => {
      const n = mid.pts[Math.round(b.s / mid.rest)]
      if (n) n.im = 1 / (1 + (b.t.len * b.t.th) / 170)
    })
    stepRope(mid, P.a, P.b, dt)
    if (held) {
      stepRope(tailL, P.offA, P.tailA, dt)
      stepRope(tailR, P.tailB, P.offB, dt)
    }
    for (const b of beads) {
      const p = at(b.s)
      b.v = (b.v + GRAVITY * p.ty * dt) * Math.pow(0.955, dt * 60)
      b.s += b.v * dt
    }
    const sorted = [...beads].sort((a, b) => a.s - b.s)
    for (let pass = 0; pass < 6; pass += 1) {
      for (let j = 0; j < sorted.length - 1; j += 1) {
        const a = sorted[j]
        const b = sorted[j + 1]
        const gap = b.s - a.s - ((a.t.len + b.t.len) * K) / 2 - 0.5
        if (gap < 0) {
          a.s += gap / 2
          b.s -= gap / 2
          const v = (a.v + b.v) / 2
          a.v = v
          b.v = v
        }
      }
      for (const b of sorted) {
        const lo = startS + (b.t.len * K) / 2
        const hi = endS - (b.t.len * K) / 2
        if (b.s < lo) { b.s = lo; b.v = Math.max(0, b.v) }
        if (b.s > hi) { b.s = hi; b.v = Math.min(0, b.v) }
      }
    }
    /* pendants swing from their ring */
    for (const b of beads) {
      if (b.t.shape !== 'pendant') continue
      const p = at(b.s)
      const l = 19 * K
      const vx = b.lx == null ? 0 : (p.x - b.lx) / dt
      const ax = Math.max(-4000, Math.min(4000, b.lvx == null ? 0 : (vx - b.lvx) / dt))
      b.lx = p.x
      b.lvx = vx
      b.w = ((b.w || 0) + (-(GRAVITY / l) * Math.sin(b.phi || 0) - (ax / l) * Math.cos(b.phi || 0)) * dt) * Math.pow(0.96, dt * 60)
      b.phi = (b.phi || 0) + b.w * dt
    }
  }

  const drawThread = (pts, alpha = 1) => {
    ctx.fillStyle = THREAD
    ctx.globalAlpha = alpha
    for (let i = 0; i < pts.length - 1; i += 1) {
      const a = pts[i]
      const b = pts[i + 1]
      const n = Math.max(1, Math.round(Math.hypot(b.x - a.x, b.y - a.y) / 2.2))
      for (let j = 0; j < n; j += 1) {
        const u = j / n
        ctx.beginPath()
        ctx.arc(a.x + (b.x - a.x) * u, a.y + (b.y - a.y) * u, 0.95, 0, Math.PI * 2)
        ctx.fill()
      }
    }
    ctx.globalAlpha = 1
  }

  const drawHand = (hand, alpha, shift) => {
    if (!hand.img.complete) return
    ctx.globalAlpha = alpha
    ctx.drawImage(hand.img, hand.x + shift * hand.side, hand.y, hand.width * hand.sc, hand.height * hand.sc)
    ctx.globalAlpha = 1
  }

  const layoutTied = () => {
    const total = beads.reduce((sum, b) => sum + b.t.len * K, 0)
    const R = Math.max(74 * K, (total / (2 * Math.PI)) * 1.06)
    const cx = W / 2
    const cy = H * 0.46
    let cum = 0
    Object.assign(tied, { R, cx, cy })
    ;[...beads].sort((a, b) => a.s - b.s).forEach((b) => {
      const u = 0.5 + (cum + (b.t.len * K) / 2 - total / 2) / (2 * Math.PI * R)
      const a = -Math.PI / 2 - 2 * Math.PI * u
      cum += b.t.len * K
      b.ta = a
      b.tx = cx + Math.cos(a) * R
      b.ty = cy + Math.sin(a) * R
      b.trot = a + Math.PI / 2
    })
  }

  const draw = () => {
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0)
    ctx.clearRect(0, 0, W, H)
    const e = tied ? (reduce ? 1 : easeInOut(Math.min(1, (time - tied.start) / TIE_SECONDS))) : 0
    const shift = e * W * 0.06
    const fade = 1 - e
    if (held) {
      posed.forEach((hand) => drawHand(hand, 1 - e * 0.45, shift))
      if (fade > 0) {
        drawThread(tailL.pts, fade)
        drawThread(tailR.pts, fade)
      }
    }
    if (!tied) {
      drawThread(mid.pts)
      if (held) posed.forEach((hand) => drawThread(loop(hand)))
      for (const b of beads) {
        const p = at(b.s)
        drawBead(ctx, b.t, p.x, p.y, Math.atan2(p.ty, p.tx), K, 1, b.phi || 0)
      }
      for (const f of flying) {
        const q = easeInOut(Math.min(1, (time - f.start) / FLY_SECONDS))
        const p = at(startS + (f.t.len * K) / 2)
        const mx = (f.x0 + p.x) / 2
        const my = Math.min(f.y0, p.y) - 90
        const x = (1 - q) ** 2 * f.x0 + 2 * (1 - q) * q * mx + q * q * p.x
        const y = (1 - q) ** 2 * f.y0 + 2 * (1 - q) * q * my + q * q * p.y
        drawBead(ctx, f.t, x, y, q * Math.atan2(p.ty, p.tx), K)
      }
      return
    }
    if (held && fade > 0) posed.forEach((hand) => drawThread(loop(hand, shift), fade))
    const bob = reduce ? 0 : Math.sin(time * 1.6) * 3 * e
    const ring = []
    for (let i = 0; i <= 120; i += 1) {
      const q = i / 120
      const fi = q * (mid.n - 1)
      const j = Math.min(mid.n - 2, Math.floor(fi))
      const t = fi - j
      const a = tied.from[j]
      const b = tied.from[j + 1]
      const fx = a.x + (b.x - a.x) * t
      const fy = a.y + (b.y - a.y) * t
      const ang = -Math.PI / 2 - 2 * Math.PI * q
      ring.push({ x: fx + (tied.cx + Math.cos(ang) * tied.R - fx) * e, y: fy + (tied.cy + Math.sin(ang) * tied.R + bob - fy) * e })
    }
    drawThread(ring)
    if (e > 0.95) {
      const kx = tied.cx
      const ky = tied.cy - tied.R + bob
      ctx.strokeStyle = THREAD
      ctx.lineWidth = 1.6
      ctx.lineCap = 'round'
      ctx.beginPath()
      ctx.moveTo(kx, ky)
      ctx.quadraticCurveTo(kx - 10, ky - 14, kx - 16, ky - 26)
      ctx.moveTo(kx, ky)
      ctx.quadraticCurveTo(kx + 8, ky - 12, kx + 18, ky - 22)
      ctx.stroke()
      ctx.beginPath()
      ctx.arc(kx, ky, 3.2 * K, 0, Math.PI * 2)
      ctx.fillStyle = CRIMP
      ctx.fill()
    }
    for (const b of beads) {
      const swing = (b.phi || 0) * (1 - e) + (reduce ? 0 : Math.sin(time * 1.6 + 1) * 0.08 * e)
      drawBead(ctx, b.t, b.fx + (b.tx - b.fx) * e, b.fy + (b.ty + bob - b.fy) * e, lerpAngle(b.frot, b.trot, e), K, 1, swing)
    }
  }

  const land = (f) => {
    const b = { t: f.t, id: f.id, s: startS + (f.t.len * K) / 2, v: 90 }
    beads.push(b)
    const p = at(b.s)
    pluck(p.x, p.y, 6)
  }

  const report = (full = false) => {
    onChange({ count: beads.length + flying.length, tied: !!tied, full })
  }

  /* reduced motion: no animation, just jump to where things come to rest */
  const settle = () => {
    for (let i = 0; i < 360; i += 1) step(1 / 60)
    draw()
  }

  const tick = (now) => {
    raf = 0
    const dt = last ? Math.min(0.033, (now - last) / 1000) : 1 / 60
    last = now
    time += dt
    if (!tied) {
      step(dt / 2)
      step(dt / 2)
      for (let i = flying.length - 1; i >= 0; i -= 1) {
        if (time - flying[i].start >= FLY_SECONDS) {
          land(flying[i])
          flying.splice(i, 1)
        }
      }
    }
    draw()
    if (running) raf = requestAnimationFrame(tick)
  }

  const resize = () => {
    const r = stage.getBoundingClientRect()
    DPR = Math.min(2, window.devicePixelRatio || 1)
    W = r.width
    H = r.height
    K = Math.max(0.75, Math.min(1.45, W / 880))
    canvas.width = Math.round(W * DPR)
    canvas.height = Math.round(H * DPR)
    poseHands()
    const keep = mid ? beads.map((b) => (b.s - startS) / Math.max(1, endS - startS)) : []
    initRopes()
    beads.forEach((b, i) => {
      b.s = startS + keep[i] * (endS - startS)
      b.v = 0
    })
    if (tied) layoutTied()
    if (reduce) settle()
    else draw()
  }

  if (held) held.forEach((hand) => { hand.img.onload = () => (reduce ? settle() : draw()) })
  const observer = new ResizeObserver(resize)
  observer.observe(stage)
  resize()

  const onPointerDown = (event) => {
    if (tied) return
    const r = canvas.getBoundingClientRect()
    pluck(event.clientX - r.left, event.clientY - r.top, 14)
  }
  canvas.addEventListener('pointerdown', onPointerDown)

  return {
    play() {
      if (reduce || running) return
      running = true
      last = 0
      raf = requestAnimationFrame(tick)
    },
    pause() {
      running = false
      cancelAnimationFrame(raf)
      raf = 0
    },
    add(id, fromEl) {
      if (tied) return
      const t = BEAD_BY_ID[id]
      const used = [...beads, ...flying].reduce((sum, b) => sum + b.t.len * K, 0)
      if (used + t.len * K > endS - startS - 24) {
        report(true)
        return
      }
      const s = stage.getBoundingClientRect()
      const r = fromEl.getBoundingClientRect()
      const f = { t, id: order, x0: r.left + r.width / 2 - s.left, y0: r.top + r.height / 2 - s.top, start: time }
      order += 1
      if (reduce) {
        land(f)
        settle()
      } else flying.push(f)
      report()
    },
    undo() {
      if (tied) return
      if (flying.length) flying.pop()
      else {
        const newest = beads.reduce((m, b) => (!m || b.id > m.id ? b : m), null)
        if (newest) beads.splice(beads.indexOf(newest), 1)
      }
      if (reduce) settle()
      report()
    },
    reset() {
      beads = []
      flying = []
      tied = null
      initRopes()
      if (reduce) settle()
      report()
    },
    tie() {
      if (!beads.length || tied || flying.length) return
      beads.forEach((b) => {
        const p = at(b.s)
        b.fx = p.x
        b.fy = p.y
        b.frot = Math.atan2(p.ty, p.tx)
      })
      tied = { start: time, from: mid.pts.map((n) => ({ x: n.x, y: n.y })) }
      layoutTied()
      if (reduce) draw()
      report()
    },
    /* a square picture of the finished bracelet */
    snapshot({ background, ink, muted, display, body }) {
      if (!tied) return null
      const S = 1080
      const c = document.createElement('canvas')
      c.width = S
      c.height = S
      const x = c.getContext('2d')
      x.fillStyle = background
      x.fillRect(0, 0, S, S)
      const sc = Math.min(3.2, (S * 0.26) / tied.R)
      const cx = S / 2
      const cy = S * 0.42
      const R = tied.R * sc
      x.fillStyle = THREAD
      const n = Math.round((2 * Math.PI * R) / 2.6)
      for (let i = 0; i < n; i += 1) {
        const a = (i / n) * 2 * Math.PI
        x.beginPath()
        x.arc(cx + Math.cos(a) * R, cy + Math.sin(a) * R, 1.4, 0, Math.PI * 2)
        x.fill()
      }
      x.strokeStyle = THREAD
      x.lineWidth = 2.4
      x.lineCap = 'round'
      x.beginPath()
      x.moveTo(cx, cy - R)
      x.quadraticCurveTo(cx - 15, cy - R - 21, cx - 24, cy - R - 39)
      x.moveTo(cx, cy - R)
      x.quadraticCurveTo(cx + 12, cy - R - 18, cx + 27, cy - R - 33)
      x.stroke()
      for (const b of beads) drawBead(x, b.t, cx + Math.cos(b.ta) * R, cy + Math.sin(b.ta) * R, b.trot, K * sc)
      x.textAlign = 'center'
      x.fillStyle = ink
      x.font = `44px ${display}`
      x.fillText('made by me', cx, S - 150)
      x.fillStyle = muted
      x.font = `26px ${body}`
      x.fillText('on chuka.design', cx, S - 104)
      return c.toDataURL('image/png')
    },
    destroy() {
      this.pause()
      observer.disconnect()
      canvas.removeEventListener('pointerdown', onPointerDown)
    },
  }
}
