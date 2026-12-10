import Lenis from 'lenis'
import { useEffect } from 'react'
import { gsap, motionOK, ScrollTrigger } from './gsap.js'

// Mouse wheel er scroll ke narom (inertia) kore, ar ScrollTrigger er sathe milay.
export function useSmoothScroll() {
  useEffect(() => {
    if (!window.matchMedia(motionOK).matches) return

    const lenis = new Lenis({
      lerp: 0.085, // komale aro bhari/narom, barale druto
      // menu khola thakle pichoner page nore na
      virtualScroll: () => !document.querySelector('dialog[open]'),
    })
    const tick = (time) => lenis.raf(time * 1000)

    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
    }
  }, [])
}
