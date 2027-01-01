import { useState } from 'react'

const GROUPS = [
  {
    id: 'brand',
    num: '01',
    title: 'Brand & Identity',
    desc: 'Identities people remember — built to work across every touchpoint.',
    items: [
      ['Brand Strategy', 'Positioning, messaging and visual direction.'],
      ['Visual Identity', 'Logos, colour systems, typography and guidelines.'],
      ['Print & Collateral', 'Cards, decks, packaging and brand collateral.'],
    ],
  },
  {
    id: 'web',
    num: '02',
    title: 'Web & Digital',
    desc: 'Fast, accessible websites and digital products designed to convert.',
    items: [
      ['Marketing Sites', 'Story-led websites built for clarity and speed.'],
      ['Web Applications', 'Dashboards, portals and interactive tools.'],
      ['E-commerce', 'Storefronts, product pages and checkout flows.'],
    ],
  },
  {
    id: 'content',
    num: '03',
    title: 'Content & Social',
    desc: 'Consistent content systems that sound like you and look sharp.',
    items: [
      ['Social Systems', 'Templates and creative direction for feeds and reels.'],
      ['Copywriting', 'Web copy, founder stories and campaign lines.'],
      ['Motion & Video', 'Short-form edits, showreels and product motion.'],
    ],
  },
  {
    id: 'growth',
    num: '04',
    title: 'Growth & Visibility',
    desc: 'Get found, get remembered, and turn attention into enquiries.',
    items: [
      ['SEO & Local Search', 'Technical SEO, content structure and profiles.'],
      ['Paid Campaigns', 'Search and social campaigns built around clear offers.'],
      ['Lead Systems', 'Landing pages, forms and enquiry workflows.'],
    ],
  },
]

export default function Services() {
  const [open, setOpen] = useState('brand')

  return (
    <section className="sec services" id="services">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <span className="eyebrow" data-r>
              What we do
            </span>
            <h2 className="h2" data-r>
              Everything your brand needs, under one roof.
            </h2>
          </div>
          <p className="lead" data-r>
            Strategy, design, build and growth working together as one system —
            not disconnected deliverables.
          </p>
        </div>

        <div className="groups">
          {GROUPS.map((g) => {
            const isOpen = open === g.id
            return (
              <div
                key={g.id}
                className={`grp ${isOpen ? 'open' : ''}`}
                data-r
              >
                <button
                  type="button"
                  className="grp-h"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? '' : g.id)}
                >
                  <small>{g.num}</small>
                  <b>{g.title}</b>
                  <em>{g.items.length} services</em>
                  <i aria-hidden="true" />
                </button>

                <div className="grp-b">
                  <div className="grp-b-in">
                    <div className="grp-in">
                      <div className="svc-intro">
                        <p>{g.desc}</p>
                      </div>

                      <div className="svc-list">
                        {g.items.map(([title, copy]) => (
                          <div className="svc-item" key={title}>
                            <b>{title}</b>
                            <span>{copy}</span>
                          </div>
                        ))}
                      </div>

                      <div className="grp-visual" aria-hidden="true">
                        <span className="logo-hex" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}