import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import SceneBackdrop from '../components/SceneBackdrop.jsx'

gsap.registerPlugin(ScrollTrigger)

export default function JourneyScene() {
  const sceneRef = useRef(null)
  const line1 = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(line1.current, { autoAlpha: 0, y: 18 })
      gsap
        .timeline({
          scrollTrigger: { trigger: sceneRef.current, start: 'top 65%', toggleActions: 'play none none reverse' },
        })
        .to(line1.current, { autoAlpha: 1, y: 0, duration: 1.3, ease: 'power2.out' })
    }, sceneRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sceneRef} className="scene">
      <SceneBackdrop image="/images/scene-bus.jpg" rain="medium" sceneRef={sceneRef} />
      <div className="scene-content">
        <p ref={line1} className="display-line">Come with me.</p>
      </div>
    </section>
  )
}
