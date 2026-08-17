import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import Fog from './Fog.jsx'
import Rain from './Rain.jsx'

gsap.registerPlugin(ScrollTrigger)

export default function SceneBackdrop({ image, rain = 'medium', fog = true, sceneRef }) {
  const imgRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(imgRef.current, {
        yPercent: 14,
        scale: 1.08,
        ease: 'none',
        scrollTrigger: {
          trigger: sceneRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, sceneRef)
    return () => ctx.revert()
  }, [sceneRef])

  return (
    <div className="scene-backdrop" aria-hidden="true">
      <div
        ref={imgRef}
        className="scene-backdrop__img"
        style={{ backgroundImage: `url(${image})` }}
      />
      {fog && <Fog />}
      <Rain intensity={rain} />
      <div className="scene-backdrop__scrim" />
    </div>
  )
}
