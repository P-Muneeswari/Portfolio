import { useEffect, useRef } from 'react'

const COLORS = ['#c9a6e8', '#a678c8', '#f4ecdf', '#d9b56c']

// Gold and lavender dust that gathers into a word and scatters from the pointer
export default function Particles({ word }) {
  const ref = useRef(null)
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const pointer = { x: -999, y: -999 }
    let dots = [], frame, w, h, alive = true

    const build = () => {
      w = canvas.clientWidth; h = canvas.clientHeight
      const dpr = Math.min(devicePixelRatio || 1, 2)
      canvas.width = w * dpr; canvas.height = h * dpr
      const off = document.createElement('canvas')
      off.width = w; off.height = h
      const o = off.getContext('2d')
      o.font = `800 100px 'Unbounded Variable', sans-serif`
      const size = Math.min((w * 0.94 / o.measureText(word).width) * 100, h * 0.8)
      o.font = `800 ${size}px 'Unbounded Variable', sans-serif`
      o.textAlign = 'center'; o.textBaseline = 'middle'
      o.fillText(word, w / 2, h / 2)
      const data = o.getImageData(0, 0, w, h).data
      const gap = w < 600 ? 4 : 6
      dots = []
      for (let y = 0; y < h; y += gap) {
        for (let x = 0; x < w; x += gap) {
          if (data[(y * w + x) * 4 + 3] > 128) {
            dots.push({
              tx: x, ty: y,
              x: still ? x : Math.random() * w, y: still ? y : Math.random() * h,
              vx: 0, vy: 0, r: (w < 600 ? 1.8 : 2.5) + Math.random(),
              c: COLORS[(Math.random() * COLORS.length) | 0], p: Math.random() * 6.28,
            })
          }
        }
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw = (t) => {
      ctx.clearRect(0, 0, w, h)
      for (const d of dots) {
        if (!still) {
          const dx = d.x - pointer.x, dy = d.y - pointer.y
          const dist = Math.hypot(dx, dy)
          if (dist < 90 && dist > 0) {
            const push = (90 - dist) / 90
            d.vx += (dx / dist) * push * 5; d.vy += (dy / dist) * push * 5
          }
          d.vx += (d.tx + Math.sin(t / 700 + d.p) * 1.5 - d.x) * 0.02
          d.vy += (d.ty + Math.cos(t / 900 + d.p) * 1.5 - d.y) * 0.02
          d.vx *= 0.86; d.vy *= 0.86
          d.x += d.vx; d.y += d.vy
        }
        ctx.fillStyle = d.c
        ctx.fillRect(d.x, d.y, d.r, d.r)
      }
      if (!still) frame = requestAnimationFrame(draw)
    }

    const start = () => { if (!alive) return; cancelAnimationFrame(frame); build(); frame = requestAnimationFrame(draw) }
    const move = (e) => { const b = canvas.getBoundingClientRect(); pointer.x = e.clientX - b.left; pointer.y = e.clientY - b.top }
    const leave = () => { pointer.x = pointer.y = -999 }
    let lastWidth = innerWidth
    const resize = () => { if (innerWidth !== lastWidth) { lastWidth = innerWidth; start() } }

    document.fonts.load("800 100px 'Unbounded Variable'").then(start)
    addEventListener('pointermove', move)
    addEventListener('pointerup', leave)
    addEventListener('resize', resize)
    return () => {
      alive = false; cancelAnimationFrame(frame)
      removeEventListener('pointermove', move); removeEventListener('pointerup', leave); removeEventListener('resize', resize)
    }
  }, [word])
  return <canvas ref={ref} className="dust" aria-hidden="true" />
}