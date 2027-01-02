import { Link, useParams } from 'react-router-dom'
import { PROJECTS } from '../data/projects.js'
import { usePageMeta } from '../hooks/usePageMeta.js' // ✅ NEW: meta hook import

export default function CaseStudy() {
  const { slug } = useParams()
  const project = PROJECTS.find((p) => p.slug === slug)

  // ✅ NEW: Page title + meta description (hook hamesha top par, early return se pehle)
  // Agar project mila toh uska title/summary, warna fallback
  usePageMeta({
    title: project ? `${project.title} · Studio Lumen` : 'Case study · Studio Lumen',
    description: project
      ? project.summary
      : 'Studio Lumen case study.',
  })

  if (!project) {
    return (
      <div className="sec" style={{ paddingTop: '140px' }}>
        <div className="wrap">
          <span className="eyebrow">Case study</span>
          <h1 style={{ marginTop: '20px' }}>Project not found.</h1>
          <p style={{ marginTop: '18px' }}>
            <Link to="/work" className="btn ghost">
              ← Back to work
              <span className="ar">
                <span>→</span>
                <span>→</span>
              </span>
            </Link>
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="case-page">
      <section className="sec cs-hero" style={{ paddingTop: '140px' }}>
        <div className="wrap">
          <Link to="/work" className="tlink" data-r>
            <i>←</i> All work
          </Link>

          <span className="eyebrow" style={{ marginTop: '24px' }} data-r>
            Case study · {project.categoryLabel}
          </span>

          <h1 style={{ marginTop: '18px' }} data-r>
            {project.title}
          </h1>

          <p className="lead" style={{ marginTop: '18px' }} data-r>
            {project.summary}
          </p>

          <div className="cs-chips" data-r>
            {project.services.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Metric band */}
      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="cs-band" data-r>
            <div className="cs-band-num">
              <b>{project.metric}</b>
              <span>{project.metricLabel}</span>
            </div>
            <div className="cs-pal">
              {project.palette.map((c) => (
                <span key={c} style={{ '--c': c }} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Story rows */}
      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap cs-rows">
          <article className="cs-row" data-r>
            <span className="cs-ix">01 · Challenge</span>
            <h2>What was getting in the way</h2>
            <p>{project.challenge}</p>
          </article>

          <article className="cs-row" data-r>
            <span className="cs-ix">02 · Approach</span>
            <h2>How we built the system</h2>
            <p>{project.approach}</p>
          </article>

          <article className="cs-row" data-r>
            <span className="cs-ix">03 · Outcome</span>
            <h2>What changed</h2>
            <p>{project.outcome}</p>
          </article>
        </div>
      </section>

      {/* CTA */}
      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="cta-card" data-r>
            <span className="eyebrow">Your turn</span>
            <h2>Let’s find the right direction for your brand.</h2>
            <div className="cta-actions">
              <Link to="/contact" className="btn">
                Start a project
                <span className="ar">
                  <span>↗</span>
                  <span>↗</span>
                </span>
              </Link>
              <Link to="/work" className="btn ghost">
                Back to all work
                <span className="ar">
                  <span>→</span>
                  <span>→</span>
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}