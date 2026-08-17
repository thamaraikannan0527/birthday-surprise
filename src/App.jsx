import { useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

import GiftIntro from './components/GiftIntro.jsx'
import Grain from './components/Grain.jsx'
import Vignette from './components/Vignette.jsx'
import CustomCursor from './components/CustomCursor.jsx'
import MusicControl from './components/MusicControl.jsx'

import RainScene from './sections/RainScene.jsx'
import HomeScene from './sections/HomeScene.jsx'
import JourneyScene from './sections/JourneyScene.jsx'
import MemoriesSection from './sections/MemoriesSection.jsx'
import FinalScene from './sections/FinalScene.jsx'

import './styles/scenes.css'
import './styles/memories.css'
import './styles/final.css'
import './styles/gift-intro.css'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const [entered, setEntered] = useState(false)
  const lenisRef = useRef(null)

  // mobile-safe viewport height custom property
  useEffect(() => {
    const setVh = () => document.documentElement.style.setProperty('--vh', `${window.innerHeight}px`)
    setVh()
    window.addEventListener('resize', setVh)
    window.addEventListener('orientationchange', setVh)
    return () => {
      window.removeEventListener('resize', setVh)
      window.removeEventListener('orientationchange', setVh)
    }
  }, [])

  // lock scroll until the visitor taps in
  useEffect(() => {
    document.body.style.overflow = entered ? '' : 'hidden'
  }, [entered])

  // smooth scroll, wired into GSAP's ticker so ScrollTrigger and Lenis agree
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => 1 - Math.pow(1 - t, 3),
      smoothWheel: true,
    })
    lenisRef.current = lenis

    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
    }
  }, [])

  function handleEnter() {
    setEntered(true)
    requestAnimationFrame(() => ScrollTrigger.refresh())
  }

  return (
    <>
      <GiftIntro onComplete={handleEnter} />
      <CustomCursor />
      <Grain />
      <Vignette />
      <MusicControl />

      <main>
        <RainScene />
        <HomeScene />
        <JourneyScene />
        <MemoriesSection />
        <FinalScene />
      </main>
    </>
  )
}
