import { useEffect, useRef, useState } from 'react'
import { skills } from '../content.js'

const look = {
  Code: 'bg-accent text-white',
  BI: 'bg-ink text-white',
  Analysis: 'bg-tint text-ink',
}
const groups = { Code: 'Code and querying', BI: 'BI and spreadsheets', Analysis: 'Analysis' }

// Circles under gravity (Verlet integration), draggable. Stops itself once everything settles.
export default function SkillPit() {
  const box = useRef(null)
  const els = useRef([])
  const api = useRef({})
  const [picked, setPicked] = useState(0)

  useEffect(() => {
    const el = box.current
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let W = 0, H = 0, balls = [], raf = 0, quiet = 0, held = null, width = 0

    const build = () => {
      W = el.clientWidth
      H = el.clientHeight
      const small = W < 560
      const k = small ? 0.78 : 1.12
      const cols = small ? 4 : 6
      balls = skills.map(([label], i) => {
        const r = (label.length > 11 ? 50 : label.length > 8 ? 47 : 44) * k
        const x = (W / cols) * ((i % cols) + 0.5) + (Math.floor(i / cols) % 2 ? 24 : -14) + (i % 3) * 9
        const y = r + Math.floor(i / cols) * r * 1.9
        const n = els.current[i]
        n.style.width = n.style.height = r * 2 + 'px'
        n.style.fontSize = small ? '12px' : '15px'
        return { x, y, px: x, py: y, r }
      })
      if (still) for (let i = 0; i < 600; i++) step()
      paint()
    }
    const step = () => {
      let fastest = 0
      balls.forEach((b, i) => {
        if (held?.i === i) {
          b.px = b.x; b.py = b.y
          b.x = held.x; b.y = held.y
          return
        }
        const vx = Math.max(-28, Math.min(28, (b.x - b.px) * 0.985))
        const vy = Math.max(-28, Math.min(28, (b.y - b.py) * 0.985))
        fastest = Math.max(fastest, Math.abs(vx), Math.abs(vy))
        b.px = b.x; b.py = b.y
        b.x += vx; b.y += vy + 0.35
      })
      for (let pass = 0; pass < 8; pass++) {
        for (let i = 0; i < balls.length; i++) {
          for (let j = i + 1; j < balls.length; j++) {
            const a = balls[i], b = balls[j]
            const dx = b.x - a.x, dy = b.y - a.y
            const d = Math.hypot(dx, dy) || 0.01
            const over = a.r + b.r + 3 - d
            if (over <= 0) continue
            const nx = (dx / d) * over * 0.5, ny = (dy / d) * over * 0.5
            a.x -= nx; a.y -= ny
            b.x += nx; b.y += ny
          }
        }
        for (const b of balls) {
          b.x = Math.max(b.r, Math.min(W - b.r, b.x))
          b.y = Math.min(H - b.r, b.y)
        }
      }
      return fastest
    }
    const paint = () => balls.forEach((b, i) => {
      els.current[i].style.transform = `translate(${b.x - b.r}px, ${b.y - b.r}px)`
    })
    const loop = () => {
      quiet = step() < 0.6 && !held ? quiet + 1 : 0
      paint()
      raf = quiet < 90 ? requestAnimationFrame(loop) : 0
    }
    const wake = () => {
      quiet = 0
      if (!raf && !still) raf = requestAnimationFrame(loop)
    }

    const at = (e) => {
      const q = el.getBoundingClientRect()
      return { x: e.clientX - q.left, y: e.clientY - q.top }
    }
    const down = (e) => {
      const i = els.current.indexOf(e.target.closest('button'))
      if (i < 0 || still) return
      const p = at(e)
      held = { i, ox: balls[i].x - p.x, oy: balls[i].y - p.y, x: balls[i].x, y: balls[i].y }
      wake()
    }
    const move = (e) => {
      if (!held) return
      const p = at(e)
      held.x = p.x + held.ox
      held.y = p.y + held.oy
    }
    const up = () => { held = null }

    const ro = new ResizeObserver(() => {
      if (el.clientWidth === width) return
      width = el.clientWidth
      build()
      wake()
    })
    ro.observe(el)
    // Replay the drop the first time the section comes into view.
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      build()
      wake()
      io.disconnect()
    }, { threshold: 0.3 })
    io.observe(el)
    el.addEventListener('pointerdown', down)
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', up)
    api.current.shake = () => {
      balls.forEach((b) => {
        b.px = b.x + (Math.random() - 0.5) * 30
        b.py = b.y + Math.random() * 24
      })
      wake()
    }
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      el.removeEventListener('pointerdown', down)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('pointercancel', up)
    }
  }, [])

  const [label, group, note] = skills[picked]
  return (
    <div className="mt-10 grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
      <div ref={box} className="relative h-[440px] overflow-hidden rounded-3xl border border-line bg-paper">
        {skills.map(([name, g], i) => (
          <button key={name} ref={(n) => { els.current[i] = n }} onClick={() => setPicked(i)} aria-pressed={picked === i}
            className={`bubble cursor-grab active:cursor-grabbing ${look[g]} ${picked === i ? 'ring-4 ring-accent/35' : ''}`}>
            <span className="pointer-events-none px-1">{name}</span>
          </button>
        ))}
      </div>
      <div className="flex flex-col justify-between gap-8 rounded-3xl bg-mist p-7">
        <div aria-live="polite" className="min-h-40">
          <p className="text-sm text-soft">{groups[group]}</p>
          <h3 className="mt-1 text-3xl">{label}</h3>
          <p className="mt-4">{note}</p>
        </div>
        <button className="small-btn self-start motion-reduce:hidden" onClick={() => api.current.shake()}>Shake them up</button>
      </div>
    </div>
  )
}
