import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import SceneBackdrop from '../components/SceneBackdrop.jsx'

gsap.registerPlugin(ScrollTrigger)

export default function RainScene() {
  const sceneRef = useRef(null)
  const line1 = useRef(null)
  const line2 = useRef(null)
  const prompt = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set([line1.current, line2.current], { autoAlpha: 0, y: 18 })
      gsap.set(prompt.current, { autoAlpha: 0 })

      gsap
        .timeline({
          scrollTrigger: { trigger: sceneRef.current, start: 'top 90%', toggleActions: 'play none none none' },
        })
        .to(line1.current, { autoAlpha: 1, y: 0, duration: 1.3, ease: 'power2.out', delay: 0.2 })
        .to(line2.current, { autoAlpha: 1, y: 0, duration: 1.3, ease: 'power2.out' }, '-=0.6')
        .to(prompt.current, { autoAlpha: 1, duration: 1, ease: 'power1.out' }, '+=0.4')
    }, sceneRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sceneRef} className="scene">
      <SceneBackdrop image="/images/scene-rain.jpg" rain="heavy" sceneRef={sceneRef} />
      <div className="scene-content">
        <p ref={line1} className="display-line">Somewhere between the rain</p>
        <p ref={line2} className="display-line">and the silence…</p>
        <span ref={prompt} className="eyebrow">Scroll to begin</span>
      </div>
    </section>
  )
}
