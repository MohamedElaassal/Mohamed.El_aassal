<template>
  <canvas ref="canvasRef" class="fixed inset-0 pointer-events-none z-30"></canvas>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

interface TrailPoint {
  x: number
  y: number
  life: number
  maxLife: number
}

interface Spark {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  maxLife: number
}

const props = defineProps({
  enabled: { type: Boolean, default: true },
  baseSize: { type: Number, default: 10 },
  glow: { type: Number, default: 16 },
  maxPoints: { type: Number, default: 160 },
  maxSparks: { type: Number, default: 50 },
  sparkRate: { type: Number, default: 0.25 }, // probability per move
  step: { type: Number, default: 6 },
  decayMs: { type: Number, default: 900 },
  colors: {
    type: Array as () => string[],
    default: () => ['#22d3ee', '#a855f7', '#60a5fa'],
  },
})

const canvasRef = ref<HTMLCanvasElement | null>(null)
let ctx: CanvasRenderingContext2D | null = null
let dpr = 1
let width = 0
let height = 0
let points: TrailPoint[] = []
let sparks: Spark[] = []
let lastX = 0
let lastY = 0
let reducedMotion = false
let raf = 0
let lastTs = 0

const isTouch = () => (navigator.maxTouchPoints || 0) > 0

const initCanvas = () => {
  const canvas = canvasRef.value
  if (!canvas) return
  dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1))
  width = Math.floor(window.innerWidth)
  height = Math.floor(window.innerHeight)
  canvas.width = Math.floor(width * dpr)
  canvas.height = Math.floor(height * dpr)
  canvas.style.width = width + 'px'
  canvas.style.height = height + 'px'
  ctx = canvas.getContext('2d')
  if (ctx) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.globalCompositeOperation = 'lighter'
  }
}

const addInterpolated = (fromX: number, fromY: number, toX: number, toY: number) => {
  const dx = toX - fromX
  const dy = toY - fromY
  const dist = Math.hypot(dx, dy)
  if (dist === 0) return
  const steps = Math.max(1, Math.floor(dist / props.step))
  for (let i = 1; i <= steps; i++) {
    const t = i / steps
    points.push({ x: fromX + dx * t, y: fromY + dy * t, life: 0, maxLife: props.decayMs })
  }
  if (points.length > props.maxPoints) points.splice(0, points.length - props.maxPoints)
}

const spawnSparks = (x: number, y: number) => {
  if (Math.random() > props.sparkRate) return
  const count = 1 + (Math.random() < 0.3 ? 1 : 0)
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2
    const speed = 0.8 + Math.random() * 1.6
    sparks.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 0,
      maxLife: 500 + Math.random() * 500,
    })
  }
  if (sparks.length > props.maxSparks) sparks.splice(0, sparks.length - props.maxSparks)
}

const drawTrailPoint = (p: TrailPoint) => {
  if (!ctx) return
  const t = p.life / p.maxLife
  const alpha = Math.max(0, 1 - t)
  const radius = Math.max(0.8, props.baseSize * (1 - t))
  const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, radius + props.glow)
  const n = props.colors.length
  for (let i = 0; i < n; i++) grad.addColorStop(i / Math.max(1, n - 1), props.colors[i])
  ctx.globalAlpha = alpha * 0.85
  ctx.shadowBlur = props.glow
  ctx.shadowColor = props.colors[1] || props.colors[0]
  ctx.fillStyle = grad
  ctx.beginPath()
  ctx.arc(p.x, p.y, radius, 0, Math.PI * 2)
  ctx.fill()
}

const drawSpark = (s: Spark) => {
  if (!ctx) return
  const t = s.life / s.maxLife
  const alpha = Math.max(0, 1 - t)
  ctx.globalAlpha = alpha
  ctx.shadowBlur = Math.max(8, props.glow * 0.7)
  ctx.shadowColor = props.colors[0]
  ctx.fillStyle = props.colors[0]
  ctx.beginPath()
  ctx.arc(s.x, s.y, 1.2 + (1 - t) * 1.2, 0, Math.PI * 2)
  ctx.fill()
}

const stepFrame = (ts: number) => {
  if (!ctx || reducedMotion || !props.enabled) {
    raf = requestAnimationFrame(stepFrame)
    return
  }
  if (!lastTs) lastTs = ts
  const dt = Math.min(50, ts - lastTs)
  lastTs = ts

  ctx.clearRect(0, 0, width, height)

  // Update
  for (let i = 0; i < points.length; i++) points[i].life += dt
  points = points.filter((p) => p.life < p.maxLife)
  for (let i = 0; i < sparks.length; i++) {
    const s = sparks[i]
    s.life += dt
    s.x += s.vx
    s.y += s.vy
    s.vx *= 0.98
    s.vy *= 0.98
  }
  sparks = sparks.filter((s) => s.life < s.maxLife)

  // Draw
  for (let i = 0; i < points.length; i++) drawTrailPoint(points[i])
  for (let i = 0; i < sparks.length; i++) drawSpark(sparks[i])

  raf = requestAnimationFrame(stepFrame)
}

const onPointerMove = (e: PointerEvent) => {
  if (reducedMotion) return
  if (e.pointerType && e.pointerType !== 'mouse') return
  const x = e.clientX
  const y = e.clientY
  if (points.length === 0) {
    lastX = x
    lastY = y
  }
  addInterpolated(lastX, lastY, x, y)
  spawnSparks(x, y)
  lastX = x
  lastY = y
}

const onResize = () => initCanvas()

const onVisibility = () => {
  if (document.hidden) {
    points = []
    sparks = []
    lastTs = 0
    if (ctx) ctx.clearRect(0, 0, width, height)
  }
}

onMounted(() => {
  reducedMotion =
    (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) ||
    isTouch()
  if (!props.enabled || reducedMotion) {
    const canvas = canvasRef.value
    if (canvas) canvas.style.display = 'none'
    return
  }
  initCanvas()
  raf = requestAnimationFrame(stepFrame)
  window.addEventListener('pointermove', onPointerMove, { passive: true })
  window.addEventListener('resize', onResize)
  document.addEventListener('visibilitychange', onVisibility)
})

onUnmounted(() => {
  if (raf) cancelAnimationFrame(raf)
  window.removeEventListener('pointermove', onPointerMove)
  window.removeEventListener('resize', onResize)
  document.removeEventListener('visibilitychange', onVisibility)
})
</script>

<style scoped></style>
