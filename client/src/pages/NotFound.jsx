import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <>
      <section className="sec" style={{ paddingTop: '140px' }}>
        <div className="wrap">
          <span className="eyebrow" data-r>404</span>
          <h1 style={{ marginTop: '24px' }} data-r>Page not found.</h1>
          <p style={{ marginTop: '24px' }} data-r>
            <Link to="/" style={{ color: 'var(--accent)', fontWeight: 600 }}>
              ← Back home
            </Link>
          </p>
        </div>
      </section>
    </>
  )
}