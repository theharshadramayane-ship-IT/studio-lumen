import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <span className="logo-hex" aria-hidden="true" />
            <p className="foot-tag">
              Designing the future of your brand. A learning project built with
              React, Vite, GSAP, and Lenis.
            </p>
          </div>

          <div>
            <h4>Studio</h4>
            <ul>
              <li>Nagpur, India</li>
              <li>Mon–Fri · 9:30–18:30</li>
            </ul>
          </div>

          <div>
            <h4>Explore</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/work">Work</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4>Contact</h4>
            <ul>
              <li>
                <a href="mailto:hello@studiolumen.example">
                  hello@studiolumen.example
                </a>
              </li>
              <li>
                <a href="tel:+910000000000">+91 00000 00000</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="foot-bottom">
          <span>© {new Date().getFullYear()} Studio Lumen. All rights reserved.</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  )
}