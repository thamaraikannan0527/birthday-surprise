import { useEffect, useRef, useState } from 'react'

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false)
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const pos = useRef({ x: 0, y: 0 })
  const ring = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    setEnabled(canHover)
    if (!canHover) return

    let raf
    const move = (e) => {
      pos.current = { x: e.clientX, y: e.clientY }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`
      }
    }
    const onDown = () => ringRef.current?.classList.add('is-active')
    const onUp = () => ringRef.current?.classList.remove('is-active')
    const onOver = (e) => {
      const interactive = e.target.closest('a, button, [data-cursor-hover]')
      ringRef.current?.classList.toggle('is-hover', !!interactive)
    }

    function tick() {
      ring.current.x += (pos.current.x - ring.current.x) * 0.16
      ring.current.y += (pos.current.y - ring.current.y) * 0.16
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ring.current.x}px, ${ring.current.y}px)`
      }
      raf = requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', move)
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    window.addEventListener('mouseover', onOver)
    tick()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      window.removeEventListener('mouseover', onOver)
    }
  }, [])

  if (!enabled) return null

  return (
    <>
      <div
        ref={dotRef}
        style={{
          position: 'fixed', top: 0, left: 0, width: 5, height: 5, borderRadius: '50%',
          background: 'var(--parchment)', pointerEvents: 'none', zIndex: 90,
          marginLeft: -2.5, marginTop: -2.5, mixBlendMode: 'difference',
        }}
      />
      <div
        ref={ringRef}
        className="cursor-ring"
        style={{
          position: 'fixed', top: 0, left: 0, width: 30, height: 30, borderRadius: '50%',
          border: '1px solid rgba(237,230,214,0.5)', pointerEvents: 'none', zIndex: 89,
          marginLeft: -15, marginTop: -15, transition: 'width 0.25s ease, height 0.25s ease, margin 0.25s ease, opacity 0.25s ease',
          mixBlendMode: 'difference',
        }}
      />
      <style>{`
        body { cursor: none; }
        .cursor-ring.is-hover { width: 52px; height: 52px; margin-left: -26px; margin-top: -26px; }
        .cursor-ring.is-active { opacity: 0.4; }
      `}</style>
    </>
  )
}
