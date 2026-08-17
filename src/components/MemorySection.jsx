import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function MemorySection({ memory, index }) {
  const sectionRef = useRef(null)
  const frameRef = useRef(null)
  const imgRef = useRef(null)
  const textRef = useRef(null)
  const numberRef = useRef(null)
  const [imgFailed, setImgFailed] = useState(false)

  // rhythm: mostly alternating left/right, every 5th is a full-bleed moment
  const variant = index % 5 === 4 ? 'full' : index % 2 === 0 ? 'left' : 'right'

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(frameRef.current, { clipPath: 'inset(0 0 100% 0)' })
      gsap.set(textRef.current, { autoAlpha: 0, y: 26 })
      gsap.set(numberRef.current, { autoAlpha: 0, x: -10 })

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          toggleActions: 'play none none reverse',
        },
      })

      tl.to(frameRef.current, { clipPath: 'inset(0 0 0% 0)', duration: 1.3, ease: 'power3.inOut' })
        .to(numberRef.current, { autoAlpha: 1, x: 0, duration: 0.7, ease: 'power2.out' }, '-=0.7')
        .to(textRef.current, { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power2.out' }, '-=0.55')

      // subtle parallax on the image itself while scrolling through
      gsap.to(imgRef.current, {
        yPercent: variant === 'full' ? 12 : 8,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [variant])

  const imageEl = (
    <div ref={frameRef} className={`memory-frame memory-frame--${variant}`}>
      {!imgFailed ? (
        <img
          ref={imgRef}
          src={memory.image}
          alt={memory.title}
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="memory-img"
        />
      ) : (
        <div ref={imgRef} className="memory-placeholder">
          <span>{memory.number}</span>
        </div>
      )}
      <div className="memory-frame-shade" />
    </div>
  )

  const textEl = (
    <div ref={textRef} className="memory-copy">
      <span ref={numberRef} className="eyebrow memory-number">{memory.number}</span>
      <h3 className="display-line memory-title">{memory.title}</h3>
      <p className="memory-message">
        {memory.message.split('\n').map((line, i) => (
          <span key={i}>
            {line}
            {i < memory.message.split('\n').length - 1 && <br />}
          </span>
        ))}
      </p>
    </div>
  )

  return (
    <section ref={sectionRef} className={`memory memory--${variant}`}>
      {variant === 'full' ? (
        <>
          {imageEl}
          <div className="memory-copy-overlay">{textEl}</div>
        </>
      ) : variant === 'left' ? (
        <>
          <div className="memory-col memory-col--img">{imageEl}</div>
          <div className="memory-col memory-col--text">{textEl}</div>
        </>
      ) : (
        <>
          <div className="memory-col memory-col--text">{textEl}</div>
          <div className="memory-col memory-col--img">{imageEl}</div>
        </>
      )}
    </section>
  )
}
