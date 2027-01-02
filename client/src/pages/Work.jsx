import { useState } from 'react'
import { Link } from 'react-router-dom'
import { PROJECTS } from '../data/projects.js'
import { usePageMeta } from '../hooks/usePageMeta.js' // ✅ NEW: meta hook import

const FILTERS = [
  { id: 'all', label: 'All work' },
  { id: 'brand', label: 'Branding' },
  { id: 'web', label: 'Websites' },
  { id: 'social', label: 'Social & Content' },
]

export default function Work() {
  const [filter, setFilter] = useState('all')

  // ✅ NEW: Page title + meta description
  usePageMeta({
    title: 'Work · Studio Lumen',
    description: 'Selected brand, web and content projects by Studio Lumen.',
  })

  const visible =
    filter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter)

  return (
    <div className="work-page">
      <section className="sec work-hero" style={{ paddingTop: '140px' }}>
        <div className="wrap">
          <span className="eyebrow" data-r>
            Our work
          </span>
          <h1 style={{ marginTop: '20px' }} data-r>
            Good ideas deserve to be{' '}
            <em style={{ color: 'var(--accent)', fontStyle: 'normal' }}>
              seen in action.
            </em>
          </h1>
          <p className="lead" style={{ marginTop: '18px' }} data-r>
            Selected brand, web and content projects built around clear strategy
            and measurable outcomes.
          </p>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          {/* Filters */}
          <div className="filters" role="tablist" aria-label="Filter work" data-r>
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                className={filter === f.id ? 'on' : ''}
                onClick={() => setFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="work-grid">
            {visible.map((p) => (
              <Link
                key={p.slug}
                to={`/work/${p.slug}`}
                className="wcard"
                data-r
              >
                <div className={`wcard-visual wv-${p.visual}`}>
                  <span className="wcard-metric">{p.metric}</span>

                  {p.visual === 'brand' && (
                    <div className="w-mock-brand">
                      <span className="logo-hex" />
                      <b>{p.title}</b>
                    </div>
                  )}

                  {p.visual === 'social' && (
                    <div className="w-mock-social">
                      <span className="w-av">{p.title.charAt(0)}</span>
                      <div>
                        <b>{p.title}</b>
                        <small>Content system</small>
                      </div>
                    </div>
                  )}

                  {p.visual === 'web' && (
                    <div className="w-mock-web">
                      <div className="w-browser-bar">
                        <i />
                        <i />
                        <i />
                      </div>
                      <b>{p.title}</b>
                      <small>Website preview</small>
                    </div>
                  )}
                </div>

                <div className="wcard-body">
                  <small className="wcard-tag">{p.tag}</small>
                  <h3>{p.title}</h3>
                  <p>{p.summary}</p>
                  <span className="wcard-link">
                    Read case study <i>→</i>
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {visible.length === 0 && (
            <p className="work-empty">No projects in this category yet.</p>
          )}
        </div>
      </section>
    </div>
  )
}