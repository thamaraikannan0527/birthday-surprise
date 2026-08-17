import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import SceneBackdrop from '../components/SceneBackdrop.jsx'

gsap.registerPlugin(ScrollTrigger)

export default function HomeScene() {
  const sceneRef = useRef(null)
  const line1 = useRef(null)
  const line2 = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set([line1.current, line2.current], { autoAlpha: 0, y: 18 })
      gsap
        .timeline({
          scrollTrigger: { trigger: sceneRef.current, start: 'top 65%', toggleActions: 'play none none reverse' },
        })
        .to(line1.current, { autoAlpha: 1, y: 0, duration: 1.2, ease: 'power2.out' })
        .to(line2.current, { autoAlpha: 1, y: 0, duration: 1.2, ease: 'power2.out' }, '-=0.5')
    }, sceneRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sceneRef} className="scene">
      <SceneBackdrop image="/images/scene-home.jpg" rain="light" sceneRef={sceneRef} />
      <div className="scene-content">
        <p ref={line1} className="display-line">Some places feel like home…</p>
        <p ref={line2} className="display-line"><em>even before you've been there.</em></p>
      </div>
    </section>
  )
}
