import { useEffect, useRef, useState } from 'react'

const DURATION = 1800

export default function Preloader() {
  const [done, setDone] = useState(false)
  const [count, setCount] = useState(0)
  const rootRef = useRef(null)

  useEffect(() => {
    document.documentElement.classList.add('is-loading')

    const start = performance.now()
    let raf

    const tick = (now) => {
      const t = Math.min(1, (now - start) / DURATION)
      const eased = 1 - Math.pow(1 - t, 3)
      setCount(Math.round(eased * 100))

      if (t < 1) {
        raf = requestAnimationFrame(tick)
      } else {
        setDone(true)
        document.documentElement.classList.remove('is-loading')
        window.dispatchEvent(new CustomEvent('lumen:loaded'))
      }
    }

    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      document.documentElement.classList.remove('is-loading')
    }
  }, [])

  return (
    <div
      ref={rootRef}
      className={`preloader ${done ? 'is-done' : ''}`}
      role="progressbar"
      aria-label="Loading Studio Lumen"
      aria-valuemin="0"
      aria-valuemax="100"
      aria-valuenow={count}
    >
      <div className="pl-panel">
        <div className="pl-center">
          <div className="pl-mark" aria-hidden="true">
            <svg viewBox="0 0 100 100" className="pl-hex">
              <polygon
                className="pl-track"
                points="50,4 92,27 92,73 50,96 8,73 8,27"
              />
              <polygon
                className="pl-draw"
                pathLength="100"
                points="50,4 92,27 92,73 50,96 8,73 8,27"
                style={{ strokeDashoffset: 100 - count }}
              />
            </svg>
          </div>
          <p className="pl-word">
            Studio <em>Lumen</em>
          </p>
          <p className="pl-tag">Branding · Marketing · Growth</p>
        </div>

        <div className="pl-foot">
          <span className="pl-note">Nagpur → 10+ countries</span>
          <span className="pl-count">
            {count}
            <sup>%</sup>
          </span>
        </div>

        <div className="pl-line">
          <i style={{ transform: `scaleX(${count / 100})` }} />
        </div>
      </div>
    </div>
  )
}