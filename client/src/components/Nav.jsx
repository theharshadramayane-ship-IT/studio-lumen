import { useEffect, useState } from 'react'
import { NavLink, Link } from 'react-router-dom'

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/work', label: 'Work' },
  { to: '/about', label: 'About' },
  { to: '/brand-audit', label: 'Brand Audit' },
  { to: '/contact', label: 'Contact' },
]

export default function Nav() {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    return () => document.body.classList.remove('menu-open')
  }, [open])

  return (
    <>
      <header className={`nav ${solid ? 'solid' : ''}`}>
        <div className="wrap nav-inner">
          <Link to="/" className="logo" aria-label="Studio Lumen home">
            <span className="logo-hex" aria-hidden="true" />
            <span className="logo-word">Studio Lumen</span>
          </Link>

          <nav className="menu" aria-label="Primary">
            {LINKS.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                className={({ isActive }) => (isActive ? 'on' : undefined)}
              >
                {l.label}
              </NavLink>
            ))}
          </nav>

          <Link to="/contact" className="btn sm nav-cta">
            Start a project
            <span className="ar">
              <span>↗</span>
              <span>↗</span>
            </span>
          </Link>

          <button
            className="burger"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <i />
            <i />
          </button>
        </div>
      </header>

      <div className={`mnav ${open ? 'on' : ''}`} aria-hidden={!open}>
        <nav>
          {LINKS.map((l, i) => (
            <NavLink
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              end={l.to === '/'}
            >
              {l.label}
              <small>0{i + 1}</small>
            </NavLink>
          ))}
        </nav>
        <Link to="/contact" className="btn" onClick={() => setOpen(false)}>
          Start a project
          <span className="ar">
            <span>↗</span>
            <span>↗</span>
          </span>
        </Link>
      </div>
    </>
  )
}