import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

// Gift-box tap → cinematic video intro.
// Stage machine: 'gift' → 'opening' → 'video' → fades itself out and
// hands off to onComplete (same contract LoadingScreen used to have).
export default function GiftIntro({ onComplete }) {
  const rootRef = useRef(null)
  const eyebrowRef = useRef(null)
  const lineRef = useRef(null)
  const promptRef = useRef(null)
  const glowRef = useRef(null)
  const boxRef = useRef(null)
  const lidRef = useRef(null)
  const bowRef = useRef(null)
  const burstRef = useRef(null)
  const flashRef = useRef(null)
  const videoWrapRef = useRef(null)
  const videoRef = useRef(null)
  const skipRef = useRef(null)

  const [stage, setStage] = useState('gift') // gift | opening | video
  const [ready, setReady] = useState(false)
  const [showSkip, setShowSkip] = useState(false)
  const breatheRef = useRef(null)

  // entrance timeline + idle "breathing" loop on the gift
  useEffect(() => {
    const tl = gsap.timeline()
    tl.set(rootRef.current, { autoAlpha: 1 })
      .fromTo(glowRef.current, { autoAlpha: 0, scale: 0.7 }, { autoAlpha: 0.9, scale: 1, duration: 1.6, ease: 'power2.out' }, 0.1)
      .fromTo([boxRef.current, lidRef.current, bowRef.current], { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, duration: 1.1, ease: 'power3.out', stagger: 0.04 }, 0.25)
      .fromTo(eyebrowRef.current, { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 1, ease: 'power2.out' }, 0.5)
      .fromTo(lineRef.current, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 1.3, ease: 'power2.out' }, 0.7)
      .fromTo(promptRef.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 1, ease: 'power1.out', onComplete: () => setReady(true) }, 1.3)

    breatheRef.current = gsap.to([boxRef.current, lidRef.current, bowRef.current], {
      y: -8,
      duration: 2.4,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
      delay: 2,
    })
    gsap.to(glowRef.current, { opacity: 0.55, scale: 1.08, duration: 2.4, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 2 })
    gsap.to(promptRef.current, { opacity: 0.45, duration: 1.4, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 2 })

    return () => {
      tl.kill()
      breatheRef.current?.kill()
    }
  }, [])

  function handleTapGift() {
    if (!ready || stage !== 'gift') return
    setStage('opening')
    breatheRef.current?.kill()
    gsap.killTweensOf([glowRef.current, promptRef.current])

    const tl = gsap.timeline({
      onComplete: () => {
        setStage('video')
      },
    })

    tl.to(promptRef.current, { autoAlpha: 0, duration: 0.35, ease: 'power1.out' }, 0)
      .to(eyebrowRef.current, { autoAlpha: 0, duration: 0.35, ease: 'power1.out' }, 0)
      .to(lineRef.current, { autoAlpha: 0, y: -10, duration: 0.5, ease: 'power2.in' }, 0)
      .set(burstRef.current, { autoAlpha: 1, scale: 0.2, transformOrigin: '50% 62%' }, 0.15)
      .to(burstRef.current, { scale: 3.2, autoAlpha: 0, duration: 1.1, ease: 'power2.out' }, 0.15)
      .to(lidRef.current, { rotate: -18, y: -70, x: -12, autoAlpha: 0, duration: 0.9, ease: 'power3.in', transformOrigin: '18% 100%' }, 0.2)
      .to(bowRef.current, { y: -110, autoAlpha: 0, rotate: -10, duration: 0.85, ease: 'power2.in' }, 0.2)
      .to(boxRef.current, { scale: 0.88, autoAlpha: 0, duration: 0.7, ease: 'power2.in' }, 0.45)
      .to(glowRef.current, { scale: 2.4, autoAlpha: 0, duration: 0.9, ease: 'power2.out' }, 0.2)
      .fromTo(flashRef.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.35, ease: 'power2.out' }, 0.75)
      .to(flashRef.current, { autoAlpha: 0, duration: 0.55, ease: 'power2.in' }, 1.15)
  }

  // fade the video in and start playback once we enter the video stage
  useEffect(() => {
    if (stage !== 'video') return
    const video = videoRef.current
    gsap.fromTo(videoWrapRef.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6, ease: 'power1.out' })

    let fallbackTimer = null
    const finishAndProceed = () => proceed()

    function proceed() {
      if (fallbackTimer) clearTimeout(fallbackTimer)
      gsap.to(rootRef.current, {
        autoAlpha: 0,
        duration: 1,
        ease: 'power2.inOut',
        onComplete: () => onComplete(),
      })
    }

    if (video) {
      video.currentTime = 0
      const playPromise = video.play()
      if (playPromise && playPromise.catch) {
        playPromise.catch(() => {
          // autoplay-with-sound was blocked — mute and retry so the
          // surprise never gets stuck on a black screen
          video.muted = true
          video.play().catch(() => {
            // still failing (bad codec / missing file) — don't strand her here
            fallbackTimer = setTimeout(finishAndProceed, 2500)
          })
        })
      }
      video.addEventListener('ended', finishAndProceed)
      video.addEventListener('error', finishAndProceed)
    } else {
      fallbackTimer = setTimeout(finishAndProceed, 500)
    }

    const skipTimer = setTimeout(() => setShowSkip(true), 3000)

    return () => {
      if (video) {
        video.removeEventListener('ended', finishAndProceed)
        video.removeEventListener('error', finishAndProceed)
      }
      if (fallbackTimer) clearTimeout(fallbackTimer)
      clearTimeout(skipTimer)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage])

  function handleSkip() {
    const video = videoRef.current
    if (video) video.pause()
    gsap.to(rootRef.current, { autoAlpha: 0, duration: 0.8, ease: 'power2.inOut', onComplete: () => onComplete() })
  }

  return (
    <div ref={rootRef} className="vh-screen gift-intro" style={{ opacity: 0 }}>
      {stage !== 'video' && (
        <div
          className="gift-stage"
          onClick={handleTapGift}
          role="button"
          tabIndex={0}
          aria-label="Tap the gift to open your surprise"
          onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleTapGift()}
        >
          <p ref={eyebrowRef} className="eyebrow gift-eyebrow">For you</p>
          <p ref={lineRef} className="display-line gift-line">I have something for you&hellip;</p>

          <div className="gift-graphic">
            <div ref={glowRef} className="gift-glow" />
            <div ref={burstRef} className="gift-burst" />
            <svg viewBox="0 0 220 220" className="gift-svg" aria-hidden="true">
              <g ref={boxRef}>
                <rect x="46" y="112" width="128" height="76" rx="4" fill="url(#boxGrad)" />
                <rect x="46" y="112" width="128" height="76" rx="4" fill="none" stroke="rgba(237,230,214,0.14)" strokeWidth="1" />
                <rect x="98" y="112" width="24" height="76" fill="rgba(10,14,12,0.28)" />
              </g>
              <g ref={lidRef}>
                <rect x="38" y="90" width="144" height="30" rx="5" fill="url(#lidGrad)" />
                <rect x="98" y="90" width="24" height="30" fill="rgba(10,14,12,0.28)" />
              </g>
              <g ref={bowRef}>
                <path d="M110 92 C 88 78, 74 58, 92 46 C 106 37, 112 58, 110 92 Z" fill="url(#ribbonGrad)" />
                <path d="M110 92 C 132 78, 146 58, 128 46 C 114 37, 108 58, 110 92 Z" fill="url(#ribbonGrad)" />
                <circle cx="110" cy="90" r="9" fill="#c99a63" />
              </g>
              <defs>
                <linearGradient id="boxGrad" x1="46" y1="112" x2="174" y2="188" gradientUnits="userSpaceOnUse">
                  <stop offset="0" stopColor="#c99a63" />
                  <stop offset="1" stopColor="#96693c" />
                </linearGradient>
                <linearGradient id="lidGrad" x1="38" y1="90" x2="182" y2="120" gradientUnits="userSpaceOnUse">
                  <stop offset="0" stopColor="#d9ac74" />
                  <stop offset="1" stopColor="#a8764a" />
                </linearGradient>
                <linearGradient id="ribbonGrad" x1="74" y1="40" x2="146" y2="92" gradientUnits="userSpaceOnUse">
                  <stop offset="0" stopColor="#ede6d6" />
                  <stop offset="1" stopColor="#c7bda3" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          <p ref={promptRef} className="eyebrow gift-prompt" style={{ opacity: 0 }}>
            Tap the gift
          </p>
        </div>
      )}

      <div ref={videoWrapRef} className="gift-video-wrap" style={{ opacity: 0, pointerEvents: stage === 'video' ? 'auto' : 'none' }}>
        <video
          ref={videoRef}
          className="gift-video"
          src="/video/intro.mp4"
          playsInline
          preload="auto"
          controls={false}
        />
        {showSkip && (
          <button ref={skipRef} className="gift-skip" onClick={handleSkip}>
            Skip
          </button>
        )}
      </div>

      <div ref={flashRef} className="gift-flash" style={{ opacity: 0 }} />
    </div>
  )
}
