import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { initHero } from '../animations/hero.js'
import Services from '../components/Services.jsx'
import FeaturedWork from '../components/FeaturedWork.jsx'
import ProcessNumbers from '../components/ProcessNumbers.jsx'
import TestimonialsCta from '../components/TestimonialsCta.jsx'
import { usePageMeta } from '../hooks/usePageMeta.js' // ✅ NEW: meta hook import

export default function Home() {
  const rootRef = useRef(null)

  // ✅ NEW: Page title + meta description
  usePageMeta({
    title: 'Studio Lumen — We build brands that perform',
    description:
      'Studio Lumen is a branding, web and growth studio — strategy, identity, websites and content built to perform.',
  })

  useEffect(() => {
    const cleanup = initHero(rootRef.current)
    return cleanup
  }, [])

  return (
    <div ref={rootRef}>
      {/* ============ HERO ============ */}
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <span className="eyebrow hero-eyebrow">
              Studio Lumen · Branding & Digital
            </span>

            <h1 className="hero-title">
              <span className="ln">
                <span>We design brands</span>
              </span>
              <span className="ln">
                <span>
                  that <em>move people</em>
                </span>
              </span>
              <span className="ln">
                <span>& perform.</span>
              </span>
            </h1>

            <p className="hero-lead">
              Strategy, identity, and web experiences built to earn attention,
              create trust, and drive measurable growth.
            </p>

            <div className="hero-cta">
              <Link to="/contact" className="btn">
                Start a project
                <span className="ar">
                  <span>↗</span>
                  <span>↗</span>
                </span>
              </Link>

              <Link to="/work" className="btn ghost">
                Explore work
                <span className="ar">
                  <span>→</span>
                  <span>→</span>
                </span>
              </Link>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-ring" aria-hidden="true">
              <svg viewBox="0 0 100 100" preserveAspectRatio="none">
                <polygon points="50,2 96,26 96,74 50,98 4,74 4,26" />
              </svg>
            </div>

            <div className="hero-card">
              <span className="hero-chip">Brand Identity</span>
              <span className="hero-chip">Web & Product</span>
              <span className="hero-chip">Growth</span>

              <div className="hero-card-foot">
                <span className="logo-hex" aria-hidden="true" />
                <div>
                  <strong>100+ brands</strong>
                  <small>Nagpur → 10+ countries</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ TRUST / MARQUEE ============ */}
      <section className="trust" aria-label="Brands we have worked with">
        <div className="wrap trust-h">
          <span className="eyebrow" data-r>
            Trusted by founders &amp; teams
          </span>
          <Link to="/work" className="tlink" data-r>
            See our work <i>→</i>
          </Link>
        </div>

        <div className="mq" aria-hidden="true">
          <div className="mq-t">
            {[
              'Northstar',
              'Aperture',
              'Kinetik',
              'Veloce',
              'Halcyon',
              'Monolith',
              'Onyx',
              'Quanta',
              'Solstice',
              'Strata',
            ].flatMap((name, idx) => [
              <span key={`${name}-${idx}`}>{name}</span>,
              <i key={`dot-${name}-${idx}`} />,
            ])}
          </div>
        </div>

        <div className="wrap">
          <div className="trust-s" data-r>
            <div>
              <b>100+</b>
              <small>Brands worked with</small>
            </div>
            <div>
              <b>95%</b>
              <small>Client retention</small>
            </div>
            <div>
              <b>10M+</b>
              <small>Content impressions</small>
            </div>
            <div>
              <b>10+</b>
              <small>Countries reached</small>
            </div>
          </div>
        </div>
      </section>

      {/* ============ SERVICES ============ */}
      <Services />

      {/* ============ FEATURED WORK ============ */}
      <FeaturedWork />

      {/* ============ PROCESS + NUMBERS ============ */}
      <ProcessNumbers />

      {/* ============ TESTIMONIALS + CTA ============ */}
      <TestimonialsCta />
    </div>
  )
}