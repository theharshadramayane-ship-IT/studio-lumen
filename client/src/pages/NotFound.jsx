import { Link } from 'react-router-dom'
import { usePageMeta } from '../hooks/usePageMeta.js' // ✅ NEW: meta hook import

export default function NotFound() {
  // ✅ NEW: Page title + meta description
  usePageMeta({
    title: 'Page not found · Studio Lumen',
    description: 'The page you are looking for does not exist.',
  })

  return (
    <>
      <section className="sec" style={{ paddingTop: '140px' }}>
        <div className="wrap">
          <span className="eyebrow" data-r>
            404
          </span>
          <h1 style={{ marginTop: '24px' }} data-r>
            Page not found.
          </h1>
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