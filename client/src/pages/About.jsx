import { Link } from 'react-router-dom'
import { usePageMeta } from '../hooks/usePageMeta.js' // ✅ NEW: meta hook import

const PILLARS = [
  {
    num: '01',
    title: 'Feel',
    desc: 'Build emotional connection with a voice people actually remember.',
  },
  {
    num: '02',
    title: 'Look',
    desc: 'Stand out visually and verbally across every single touchpoint.',
  },
  {
    num: '03',
    title: 'Grow',
    desc: 'Turn attention and trust into enquiries, clients and steady growth.',
  },
]

const TEAM = [
  {
    name: 'Aarav Deshmukh',
    role: 'Founder & Creative Director',
    initial: 'A',
  },
  {
    name: 'Mira Kulkarni',
    role: 'Strategy & Brand Lead',
    initial: 'M',
  },
  {
    name: 'Rohan Iyer',
    role: 'Frontend & Motion',
    initial: 'R',
  },
  {
    name: 'Sara Khan',
    role: 'Content & Growth',
    initial: 'S',
  },
]

const BELIEFS = [
  {
    num: '01',
    title: 'Clarity over complexity.',
    desc: 'The best ideas are the ones people understand, remember, and act on.',
  },
  {
    num: '02',
    title: 'Creativity with purpose.',
    desc: 'Good design matters — especially when it solves a real business problem.',
  },
  {
    num: '03',
    title: 'Strategy before activity.',
    desc: 'More posts and ads don’t automatically mean growth. Direction comes first.',
  },
  {
    num: '04',
    title: 'Collaboration makes it better.',
    desc: 'We build with clients, not just deliver to them.',
  },
]

export default function About() {
  // ✅ NEW: Page title + meta description
  usePageMeta({
    title: 'About · Studio Lumen',
    description:
      'Studio Lumen is a branding and digital studio bringing strategy, design, content and growth together.',
  })

  return (
    <div className="about-page">
      {/* ============ HERO ============ */}
      <section className="sec about-hero" style={{ paddingTop: '140px' }}>
        <div className="wrap ab-grid">
          <div>
            <span className="eyebrow" data-r>
              About Studio Lumen
            </span>
            <h1 style={{ marginTop: '20px' }} data-r>
              A little more than{' '}
              <em style={{ color: 'var(--accent)', fontStyle: 'normal' }}>
                meets the eye.
              </em>
            </h1>
            <p className="lead" style={{ marginTop: '18px' }} data-r>
              We’re a branding and digital studio bringing strategy, design,
              content, and growth together to help businesses move forward.
            </p>
            <p className="lead" style={{ marginTop: '12px' }} data-r>
              Your brand should do more than look good. It should tell the right
              story, reach the right people, and make growth easier.
            </p>
            <div style={{ marginTop: '30px' }} data-r>
              <Link to="/brand-audit" className="btn">
                Get your brand audited
                <span className="ar">
                  <span>↗</span>
                  <span>↗</span>
                </span>
              </Link>
            </div>
          </div>

          <div className="ab-visual" data-r>
            <div className="ab-card">
              <span className="logo-hex" aria-hidden="true" />
              <strong>Studio Lumen</strong>
              <small>Branding · Web · Growth</small>
              <p>
                Since 2023 · Working with founders and teams across 10+
                countries.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============ PILLARS ============ */}
      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="pillars" data-r>
            {PILLARS.map((p) => (
              <div key={p.num} className="pillar">
                <small>{p.num}</small>
                <b>{p.title}</b>
                <span>{p.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ BELIEFS ============ */}
      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head">
            <div>
              <span className="eyebrow" data-r>
                Our way of thinking
              </span>
              <h2 className="h2" data-r>
                A few things we’ll always stand by.
              </h2>
            </div>
            <p className="lead" data-r>
              Principles that shape every project, pitch and design decision.
            </p>
          </div>

          <div className="beliefs-grid">
            {BELIEFS.map((b) => (
              <article key={b.num} className="belief-card" data-r>
                <span className="belief-hex">{b.num}</span>
                <h3>{b.title}</h3>
                <p>{b.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============ TEAM ============ */}
      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head">
            <div>
              <span className="eyebrow" data-r>
                The people behind the work
              </span>
              <h2 className="h2" data-r>
                Different strengths. One shared ambition.
              </h2>
            </div>
            <p className="lead" data-r>
              Strategists, designers, developers and growth specialists working
              as one team.
            </p>
          </div>

          <div className="team-grid">
            {TEAM.map((m) => (
              <article key={m.name} className="team-card" data-r>
                <div className="team-av" aria-hidden="true">
                  {m.initial}
                </div>
                <div className="team-meta">
                  <h3>{m.name}</h3>
                  <p>{m.role}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="cta-card" data-r>
            <span className="eyebrow">Let’s talk</span>
            <h2>Let’s find out what’s holding your brand back.</h2>
            <p className="lead">
              Start with an audit, or send us a message — we usually reply
              within one working day.
            </p>
            <div className="cta-actions">
              <Link to="/contact" className="btn">
                Start a project
                <span className="ar">
                  <span>↗</span>
                  <span>↗</span>
                </span>
              </Link>
              <Link to="/brand-audit" className="btn ghost">
                Brand audit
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