import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { initHero } from '../animations/hero.js'

export default function Home() {
  const rootRef = useRef(null)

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

          {/* Right visual — pure CSS/SVG (baad mein aapki image laga sakte hain) */}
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

      {/* ============ TEST REVEAL SECTION ============ */}
      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div
            data-r
            style={{
              height: '320px',
              background: 'var(--paper-warm)',
              borderRadius: '24px',
              display: 'grid',
              placeItems: 'center',
              color: 'var(--muted)',
            }}
          >
            Scroll to test reveal
          </div>
        </div>
      </section>
    </div>
  )
}