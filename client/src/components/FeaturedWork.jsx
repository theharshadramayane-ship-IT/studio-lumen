import { Link } from 'react-router-dom'

const PROJECTS = [
  {
    id: 'aperture',
    tag: 'Brand identity · Website',
    title: 'Aperture Studio',
    desc: 'A bold identity and portfolio site for an architecture practice.',
    metric: '2.4×',
    metricLabel: 'Enquiry growth',
    type: 'brand',
  },
  {
    id: 'kinetik',
    tag: 'Personal brand · Social',
    title: 'Kinetik Founder',
    desc: 'From quiet expert to recognised voice with a repeatable content system.',
    metric: '+38K',
    metricLabel: 'Audience growth',
    type: 'social',
  },
  {
    id: 'solstice',
    tag: 'Packaging · E-commerce',
    title: 'Solstice Goods',
    desc: 'Shelf-ready packaging and a clean store built for conversion.',
    metric: '4.8%',
    metricLabel: 'Store conversion',
    type: 'web',
  },
]

export default function FeaturedWork() {
  return (
    <section className="sec work-sec" id="work">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <span className="eyebrow" data-r>
              Selected work
            </span>
            <h2 className="h2" data-r>
              Proof, not promises.
            </h2>
          </div>
          <p className="lead" data-r>
            A glimpse of brands, websites, and content systems built to perform.
          </p>
        </div>

        <div className="hw-grid">
          {PROJECTS.map((p) => (
            <Link
              key={p.id}
              to="/work"
              className="hw-card"
              data-r
            >
              <div className={`hw-visual hw-${p.type}`}>
                <span className="hw-badge">{p.metric}</span>

                {p.type === 'brand' && (
                  <div className="hw-mock-brand">
                    <span className="logo-hex" />
                    <div>
                      <b>{p.title}</b>
                      <small>Identity system</small>
                    </div>
                  </div>
                )}

                {p.type === 'social' && (
                  <div className="hw-mock-social">
                    <div className="hw-avatar">K</div>
                    <div>
                      <b>{p.title}</b>
                      <small>{p.metricLabel}</small>
                    </div>
                  </div>
                )}

                {p.type === 'web' && (
                  <div className="hw-mock-web">
                    <div className="hw-browser-bar">
                      <i />
                      <i />
                      <i />
                    </div>
                    <b>{p.title}</b>
                    <small>Storefront preview</small>
                  </div>
                )}
              </div>

              <div className="hw-body">
                <small className="hw-tag">{p.tag}</small>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <span className="hw-link">
                  View case study <i>→</i>
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="work-foot" data-r>
          <Link to="/work" className="btn ghost">
            See all work
            <span className="ar">
              <span>→</span>
              <span>→</span>
            </span>
          </Link>
        </div>
      </div>
    </section>
  )
}