import { Link } from 'react-router-dom'

const TESTIMONIALS = [
  {
    quote:
      'Studio Lumen gave our practice a visual voice that finally matches the quality of our work. Enquiries doubled within the first quarter.',
    name: 'Maya Kapoor',
    role: 'Founder, Northstar',
    initial: 'M',
  },
  {
    quote:
      'Clear thinking, zero fluff. They connected our brand, website and content into one system we can actually maintain.',
    name: 'Arjun Mehta',
    role: 'Director, Aperture Studio',
    initial: 'A',
  },
  {
    quote:
      'Our packaging and store finally feel like one premium brand. Customers notice it immediately.',
    name: 'Sana Qureshi',
    role: 'Founder, Solstice Goods',
    initial: 'S',
  },
]

export default function TestimonialsCta() {
  return (
    <>
      {/* ============ TESTIMONIALS ============ */}
      <section className="sec voices-sec" aria-label="Client voices">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <span className="eyebrow" data-r>
                Client voices
              </span>
              <h2 className="h2" data-r>
                Brands that came back.
              </h2>
            </div>
            <p className="lead" data-r>
              Words from founders and teams we’ve partnered with.
            </p>
          </div>

          <div className="vc-grid">
            {TESTIMONIALS.map((t) => (
              <article className="vc-card" key={t.name} data-r>
                <div className="vc-top">
                  <span className="vc-av">{t.initial}</span>
                  <span className="vc-stars" aria-label="5 stars">
                    ★★★★★
                  </span>
                </div>
                <blockquote>“{t.quote}”</blockquote>
                <cite>
                  <b>{t.name}</b>
                  <span>{t.role}</span>
                </cite>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CLOSING CTA ============ */}
      <section className="sec cta-sec" id="contact-cta">
        <div className="wrap">
          <div className="cta-card" data-r>
            <span className="hx-deco a" aria-hidden="true" />
            <span className="hx-deco b" aria-hidden="true" />

            <span className="eyebrow">Let’s build your brand</span>
            <h2>
              Before we build what’s next, let’s understand what’s holding your
              brand back.
            </h2>
            <p className="lead">
              Start with a conversation. We’ll look at where you are today and
              map the clearest next step.
            </p>

            <div className="cta-actions">
              <Link to="/contact" className="btn">
                Start a project
                <span className="ar">
                  <span>↗</span>
                  <span>↗</span>
                </span>
              </Link>
              <Link to="/work" className="btn ghost">
                View our work
                <span className="ar">
                  <span>→</span>
                  <span>→</span>
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}