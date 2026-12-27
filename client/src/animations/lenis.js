import Lenis from 'lenis'
import { gsap, ScrollTrigger } from './gsap.js'

let lenisInstance = null

export function initLenis() {
  if (lenisInstance) return lenisInstance

  // Respect reduced motion
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return null
  }

  lenisInstance = new Lenis({
    lerp: 0.085,
    wheelMultiplier: 0.9,
    smoothWheel: true,
    syncTouch: false,
  })

  lenisInstance.on('scroll', ScrollTrigger.update)

  // Hook into GSAP ticker so both share the same frame loop
  gsap.ticker.add((time) => {
    lenisInstance.raf(time * 1000)
  })
  gsap.ticker.lagSmoothing(0)

  return lenisInstance
}

export function destroyLenis() {
  if (lenisInstance) {
    lenisInstance.destroy()
    lenisInstance = null
  }
}

export function getLenis() {
  return lenisInstance
}