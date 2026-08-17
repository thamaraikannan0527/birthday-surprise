import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import Rain from '../components/Rain.jsx'

gsap.registerPlugin(ScrollTrigger)

const FADE_LINES = [
  'If I could wish\nfor only one thing—',
  'not another year,\nnot another birthday,',
  "just more ordinary evenings\nwhere you're beside me…",
  'and I get to look at you\nand think,',
]

export default function FinalScene() {
  const wrapRef = useRef(null)
  const pinRef = useRef(null)
  const fadeRefs = useRef([])
  const heroRef = useRef(null)
  const birthdayRef = useRef(null)
  const heartRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

      gsap.set(fadeRefs.current, { autoAlpha: 0, y: 14 })
      gsap.set([heroRef.current, birthdayRef.current, heartRef.current], { autoAlpha: 0, y: 14 })

      if (reduce) {
        gsap.set(fadeRefs.current, { autoAlpha: 1, y: 0 })
        gsap.set([heroRef.current, birthdayRef.current, heartRef.current], { autoAlpha: 1, y: 0 })
        return
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.6,
          pin: pinRef.current,
        },
      })

      fadeRefs.current.forEach((el, i) => {
        tl.to(el, { autoAlpha: 1, y: 0, duration: 1, ease: 'power1.out' })
        tl.to(el, { autoAlpha: 0, y: -10, duration: 1, ease: 'power1.in' }, '+=0.6')
      })

      tl.to(heroRef.current, { autoAlpha: 1, y: 0, duration: 1.2, ease: 'power1.out' }, '+=0.2')
      tl.to(birthdayRef.current, { autoAlpha: 1, y: 0, duration: 1.2, ease: 'power1.out' }, '+=0.9')
      tl.to(heartRef.current, { autoAlpha: 1, y: 0, duration: 1, ease: 'power1.out' }, '+=0.7')
    }, wrapRef)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={wrapRef} className="final-wrap">
      <div ref={pinRef} className="final-pin">
        <Rain intensity="dust" />
        <div className="final-stage">
          {FADE_LINES.map((line, i) => (
            <p
              key={i}
              ref={(el) => (fadeRefs.current[i] = el)}
              className="display-line final-line final-line--fade"
            >
              {line.split('\n').map((l, j) => (
                <span key={j}>
                  {l}
                  <br />
                </span>
              ))}
            </p>
          ))}

          <div className="final-stack">
            <p ref={heroRef} className="display-line final-line final-line--hero">
              <em>"It's her."</em>
            </p>
            <p ref={birthdayRef} className="display-line final-line final-line--birthday">
              Happy 22nd Birthday.
            </p>
            <p ref={heartRef} className="final-line final-line--heart" aria-hidden="true">
              ❤️
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
