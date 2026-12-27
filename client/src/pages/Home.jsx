export default function Home() {
  return (
    <>
      <section className="sec" style={{ paddingTop: '140px' }}>
        <div className="wrap">
          <span className="eyebrow" data-r>Studio Lumen</span>
          <h1 style={{ marginTop: '24px' }} data-r>
            We build brands that perform.
          </h1>
          <p
            style={{ marginTop: '24px', maxWidth: '48ch', color: 'var(--muted)' }}
            data-r
            data-r-delay="0.15"
          >
            A learning project — React + Vite + GSAP + Lenis.
          </p>
          <div style={{ marginTop: '40px' }} data-r data-r-delay="0.3">
            <a className="btn" href="/contact">
              Start a project
              <span className="ar">
                <span>→</span>
                <span>→</span>
              </span>
            </a>
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div
            data-r
            style={{
              height: '400px',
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
    </>
  )
}