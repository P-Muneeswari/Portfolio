import { useEffect, useRef } from 'react'

// A globe of skills that spins by itself and can be dragged
export default function SkillSphere({ items }) {
  const ref = useRef(null)
  useEffect(() => {
    const box = ref.current
    const tags = [...box.children]
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const points = tags.map((_, i) => {
      const y = 1 - ((i + 0.5) / tags.length) * 2
      const r = Math.sqrt(1 - y * y), a = i * 2.39996
      return [Math.cos(a) * r, y, Math.sin(a) * r]
    })
    let ax = -0.3, ay = 0, drag = null, frame
    const render = () => {
      const radius = box.clientWidth * 0.39
      if (!drag && !still) ay += 0.004
      points.forEach(([x, y, z], i) => {
        const x1 = x * Math.cos(ay) + z * Math.sin(ay)
        const z1 = z * Math.cos(ay) - x * Math.sin(ay)
        const y1 = y * Math.cos(ax) - z1 * Math.sin(ax)
        const z2 = y * Math.sin(ax) + z1 * Math.cos(ax)
        const depth = (z2 + 1) / 2
        tags[i].style.transform = `translate(-50%, -50%) translate(${x1 * radius}px, ${y1 * radius}px) scale(${0.65 + depth * 0.5})`
        tags[i].style.opacity = 0.25 + depth * 0.75
        tags[i].style.zIndex = Math.round(depth * 100)
      })
      frame = requestAnimationFrame(render)
    }
    const down = (e) => { drag = [e.clientX, e.clientY] }
    const move = (e) => {
      if (!drag) return
      ay += (e.clientX - drag[0]) * 0.006; ax -= (e.clientY - drag[1]) * 0.006
      drag = [e.clientX, e.clientY]
    }
    const up = () => { drag = null }
    box.addEventListener('pointerdown', down)
    addEventListener('pointermove', move)
    addEventListener('pointerup', up)
    addEventListener('pointercancel', up)
    render()
    return () => {
      cancelAnimationFrame(frame); box.removeEventListener('pointerdown', down)
      removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up)
    }
  }, [items])
  return (
    <div ref={ref} className="sphere" aria-hidden="true">
      {items.map((s) => <span key={s}>{s}</span>)}
    </div>
  )
}