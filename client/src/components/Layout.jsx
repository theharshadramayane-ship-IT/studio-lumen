import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { initLenis, destroyLenis, getLenis } from '../animations/lenis.js'
import { initReveal, killAllTriggers } from '../animations/reveal.js'
import { ScrollTrigger } from '../animations/gsap.js'
import Nav from './Nav.jsx'
import Footer from './Footer.jsx'
import Preloader from './Preloader.jsx'

export default function Layout({ children }) {
  const location = useLocation()

  useEffect(() => {
    initLenis()
    return () => destroyLenis()
  }, [])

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

  return (
    <>
      <Preloader />
      <div id="top" />
      <Nav />
      <main>{children}</main>
      <Footer />
    </>
  )
}