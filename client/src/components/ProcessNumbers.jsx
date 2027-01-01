import { useEffect, useRef, useState } from 'react'

const STEPS = [
  {
    num: '01',
    title: 'Discover & Audit',
    desc: 'We look at how your brand shows up today — what works, what leaks attention, and where the opportunity is.',
  },
  {
    num: '02',
    title: 'Strategy & Direction',
    desc: 'Positioning, messaging, and a clear plan so design and build have a job to do.',
  },
  {
    num: '03',
    title: 'Design & Build',
    desc: 'Identity, website, content and campaigns built as one connected system.',
  },
  {
    num: '04',
    title: 'Launch & Refine',
    desc: 'Track what lands, fix what doesn’t, and keep improving as you grow.',
  },
]

const STATS = [
  { value: 100, suffix: '+', label: 'Brands worked with' },
  { value: 95, suffix: '%', label: 'Client retention' },
  { value: 10, suffix: 'M+', label: 'Content impressions' },
  { value: 560, suffix: 'K+', label: 'Community reached' },
]

function Counter({ target, suffix }) {
  const [val, setVal] = useState(0)
  const ref = useRef(null)
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !started.current) {
            started.current = true
            const duration = 1600
            const start = performance.now()

            const tick = (now) => {
              const p = Math.min(1, (now - start) / duration)
              const eased = 1 - Math.pow(1 - p, 3)
              setVal(Math.round(eased * target))
              if (p < 1) requestAnimationFrame(tick)
            }
            requestAnimationFrame(tick)
            io.unobserve(el)
          }
        })
      },
      { threshold: 0.4 }
    )

    io.observe(el)
    return () => io.disconnect()
  }, [target])

  return (
    <b ref={ref}>
      {val}
      <span>{suffix}</span>
    </b>
  )
}

export default function ProcessNumbers() {
  return (
    <>
      {/* ============ PROCESS ============ */}
      <section className="sec proc-sec" id="process">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <span className="eyebrow" data-r>
                How we work
              </span>
              <h2 className="h2" data-r>
                Four steps, one flight path.
              </h2>
            </div>
            <p className="lead" data-r>
              We don’t jump straight into design. First we understand the
              business, find the gaps, and build a plan that connects ideas to
              outcomes.
            </p>
          </div>

          <div className="steps-grid">
            {STEPS.map((s) => (
              <article className="step-card" key={s.num} data-r>
                <span className="step-num">{s.num}</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============ NUMBERS ============ */}
      <section className="sec nums-sec" aria-label="By the numbers">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <span className="eyebrow" data-r>
                By the numbers
              </span>
              <h2 className="h2" data-r>
                Proof that we perform.
              </h2>
            </div>
            <p className="lead" data-r>
              We work beyond borders, and the numbers keep growing with our
              clients.
            </p>
          </div>

          <div className="nums-grid">
            {STATS.map((st) => (
              <div className="num-card" key={st.label} data-r>
                <Counter target={st.value} suffix={st.suffix} />
                <p>{st.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}