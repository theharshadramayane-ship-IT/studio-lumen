import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Global defaults
gsap.defaults({
  ease: 'expo.out',
  duration: 1.1,
})

// Refresh triggers after fonts load (font swap can shift layout)
if (typeof document !== 'undefined' && document.fonts) {
  document.fonts.ready.then(() => ScrollTrigger.refresh())
}

export { gsap, ScrollTrigger }