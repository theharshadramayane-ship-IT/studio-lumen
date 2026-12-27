import { gsap, ScrollTrigger } from './gsap.js'

/**
 * Scroll reveal for elements with [data-r] attribute.
 * Options via data attributes:
 *   data-r-y="40"      vertical offset (px)
 *   data-r-x="0"       horizontal offset (px)
 *   data-r-dur="1.1"   duration
 *   data-r-delay="0"   delay
 *   data-r-stag="0.08" stagger (when on a parent with children)
 */
export function initReveal(scope = document) {
  const els = scope.querySelectorAll('[data-r]')
  if (!els.length) return

  els.forEach((el) => {
    const y = parseFloat(el.dataset.rY ?? 40)
    const x = parseFloat(el.dataset.rX ?? 0)
    const dur = parseFloat(el.dataset.rDur ?? 1.1)
    const delay = parseFloat(el.dataset.rDelay ?? 0)

    gsap.from(el, {
      y,
      x,
      opacity: 0,
      duration: dur,
      delay,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        once: true,
      },
    })
  })
}

export function killAllTriggers() {
  ScrollTrigger.getAll().forEach((t) => t.kill())
}