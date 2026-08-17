import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Interlude({ line1, line2 }) {
  const ref = useRef(null)
  const l1 = useRef(null)
  const l2 = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set([l1.current, l2.current], { autoAlpha: 0, y: 12 })
      gsap
        .timeline({
          scrollTrigger: { trigger: ref.current, start: 'top 65%', toggleActions: 'play none none reverse' },
        })
        .to(l1.current, { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power2.out' })
        .to(l2.current, { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power2.out' }, '+=0.35')
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <div ref={ref} className="interlude">
      <p ref={l1} className="display-line">{line1}</p>
      <p ref={l2} className="display-line display-line--emph">{line2}</p>
    </div>
  )
}
