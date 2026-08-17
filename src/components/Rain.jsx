import { useEffect, useRef } from 'react'

const INTENSITY = {
  light: { count: 40, speed: [4, 7], length: [8, 16], opacity: 0.18 },
  medium: { count: 80, speed: [7, 12], length: [12, 22], opacity: 0.28 },
  heavy: { count: 140, speed: [10, 18], length: [16, 32], opacity: 0.38 },
  dust: { count: 26, speed: [0.3, 0.7], length: [2, 3], opacity: 0.5 },
}

export default function Rain({ intensity = 'medium' }) {
  const canvasRef = useRef(null)
  const wrapRef = useRef(null)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const cfg = INTENSITY[intensity] || INTENSITY.medium
    let raf
    let running = true
    let w, h, dpr
    let drops = []

    const isDust = intensity === 'dust'

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      seed()
    }

    function seed() {
      drops = new Array(cfg.count).fill(0).map(() => makeDrop())
    }

    function makeDrop(initial = false) {
      const len = cfg.length[0] + Math.random() * (cfg.length[1] - cfg.length[0])
      const speed = cfg.speed[0] + Math.random() * (cfg.speed[1] - cfg.speed[0])
      return {
        x: Math.random() * w,
        y: initial ? Math.random() * h : -len - Math.random() * h * 0.4,
        len,
        speed,
        drift: isDust ? (Math.random() - 0.5) * 0.4 : (Math.random() - 0.5) * 0.6,
        opacity: cfg.opacity * (0.5 + Math.random() * 0.5),
      }
    }

    drops = new Array(cfg.count).fill(0).map(() => makeDrop(true))

    // pause when scrolled fully out of view for performance
    const io = new IntersectionObserver(
      (entries) => {
        running = entries[0]?.isIntersecting ?? true
      },
      { threshold: 0 }
    )
    if (wrapRef.current) io.observe(wrapRef.current)

    function tick() {
      raf = requestAnimationFrame(tick)
      if (!running) return
      ctx.clearRect(0, 0, w, h)
      ctx.lineCap = 'round'
      for (const d of drops) {
        if (isDust) {
          ctx.beginPath()
          ctx.fillStyle = `rgba(237,230,214,${d.opacity})`
          ctx.arc(d.x, d.y, d.len, 0, Math.PI * 2)
          ctx.fill()
        } else {
          ctx.strokeStyle = `rgba(200,215,220,${d.opacity})`
          ctx.lineWidth = 1
          ctx.beginPath()
          ctx.moveTo(d.x, d.y)
          ctx.lineTo(d.x + d.drift * 2, d.y + d.len)
          ctx.stroke()
        }
        d.y += d.speed
        d.x += d.drift
        if (d.y > h + d.len) Object.assign(d, makeDrop())
      }
    }

    resize()
    tick()
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      io.disconnect()
    }
  }, [intensity])

  return (
    <div ref={wrapRef} className="rain-canvas">
      <canvas ref={canvasRef} style={{ width: '100%', height: '100%', display: 'block' }} />
    </div>
  )
}
