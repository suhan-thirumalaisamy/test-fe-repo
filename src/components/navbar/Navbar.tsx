import { Link } from 'react-router-dom'
import './navbar.css'

export function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-content">
        <div className="navbar-logo">
          <span className="logo-text">Revolte</span>
        </div>

        <div className="navbar-menu">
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
          <Link to="/contact" className="nav-link active">
            Contact
          </Link>
        </div>

        <div className="navbar-actions">
          <button className="nav-link-text">Book a Demo</button>
          <button className="nav-button">Get Started</button>
        </div>
      </div>
    </nav>
  )
}
