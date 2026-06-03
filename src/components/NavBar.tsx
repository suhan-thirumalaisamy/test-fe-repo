import { Link } from 'react-router-dom'
import './nav-bar.css'

export function NavBar() {
  return (
    <nav className="nav-bar">
      <div className="nav-bar-content">
        <div className="nav-logo">
          <svg className="nav-logo-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
          </svg>
          <span className="nav-logo-text">Revolte</span>
        </div>

        <div className="nav-menu">
          <Link to="/" className="nav-link">
            Product
          </Link>
          <Link to="/" className="nav-link">
            Use Cases
          </Link>
          <Link to="/" className="nav-link">
            Pricing
          </Link>
          <Link to="/" className="nav-link">
            Security
          </Link>
          <Link to="/contact" className="nav-link nav-link-active">
            Contact
          </Link>
        </div>

        <div className="nav-actions">
          <button className="nav-button nav-button-secondary">
            Book a Demo
          </button>
          <button className="nav-button nav-button-primary">
            Get Started
          </button>
        </div>
      </div>
    </nav>
  )
}
