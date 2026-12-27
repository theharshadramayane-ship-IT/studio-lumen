import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { initLenis, destroyLenis, getLenis } from '../animations/lenis.js'
import { initReveal, killAllTriggers } from '../animations/reveal.js'
import { ScrollTrigger } from '../animations/gsap.js'

export default function Layout({ children }) {
  const location = useLocation()

  // Init Lenis once
  useEffect(() => {
    initLenis()
    return () => destroyLenis()
  }, [])

  // On route change: scroll to top + re-init reveal + refresh triggers
  useEffect(() => {
    const lenis = getLenis()
    if (lenis) {
      lenis.scrollTo(0, { immediate: true })
    } else {
      window.scrollTo(0, 0)
    }

    killAllTriggers()

    const id = requestAnimationFrame(() => {
      initReveal(document)
      ScrollTrigger.refresh()
    })

    return () => cancelAnimationFrame(id)
  }, [location.pathname])

  return <>{children}</>
}