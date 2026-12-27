import { gsap } from './gsap.js'

export function initHero(root) {
  if (!root) return () => {}

  const ctx = gsap.context(() => {
    const play = () => {
      const tl = gsap.timeline({
        defaults: { ease: 'expo.out', duration: 1.05 },
      })

      tl.from('.hero-eyebrow', { y: 24, opacity: 0 })
        .from(
          '.hero-title .ln > span',
          { yPercent: 110, duration: 1.2, stagger: 0.09 },
          '-=0.85'
        )
        .from('.hero-lead', { y: 20, opacity: 0 }, '-=0.75')
        .from('.hero-cta > *', { y: 18, opacity: 0, stagger: 0.08 }, '-=0.65')
        .from('.hero-visual', { scale: 0.94, opacity: 0, duration: 1.3 }, '-=0.95')
        .from('.hero-chip', { y: 18, opacity: 0, stagger: 0.08 }, '-=0.7')
    }

    // Agar preloader already done hai toh turant chalao, warna event ka wait karo
    if (document.documentElement.classList.contains('is-loading')) {
      window.addEventListener('lumen:loaded', play, { once: true })
    } else {
      play()
    }
  }, root)

  return () => ctx.revert()
}