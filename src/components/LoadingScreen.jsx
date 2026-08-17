import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

export default function LoadingScreen({ onEnter }) {
  const rootRef = useRef(null)
  const lineRef = useRef(null)
  const promptRef = useRef(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const tl = gsap.timeline()
    tl.set(rootRef.current, { autoAlpha: 1 })
      .fromTo(
        lineRef.current,
        { autoAlpha: 0, y: 14 },
        { autoAlpha: 1, y: 0, duration: 1.8, ease: 'power2.out', delay: 0.4 }
      )
      .fromTo(
        promptRef.current,
        { autoAlpha: 0 },
        { autoAlpha: 1, duration: 1.2, ease: 'power1.out', onComplete: () => setReady(true) },
        '+=0.8'
      )
    return () => tl.kill()
  }, [])

  function handleEnter() {
    if (!ready) return
    gsap.to(rootRef.current, {
      autoAlpha: 0,
      duration: 1.1,
      ease: 'power2.inOut',
      onComplete: () => onEnter(),
    })
  }

  return (
    <div
      ref={rootRef}
      className="vh-screen"
      onClick={handleEnter}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '1.6rem',
        background: '#07090a',
        opacity: 0,
        cursor: 'pointer',
        padding: '0 1.5rem',
        textAlign: 'center',
      }}
    >
      <p
        ref={lineRef}
        className="display-line"
        style={{ fontSize: 'clamp(1.3rem, 4.4vw, 1.9rem)', fontWeight: 300, letterSpacing: '0.01em' }}
      >
        Something made just for you.
      </p>
      <p ref={promptRef} className="eyebrow" style={{ opacity: 0 }}>
        Tap to begin
      </p>
    </div>
  )
}
