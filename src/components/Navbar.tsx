import { Link } from 'react-router-dom'
import './Navbar.css'

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">
          <span className="logo-icon">R</span>
          <span className="logo-text">evolte</span>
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
          <button className="nav-link demo-link">Book a Demo</button>
          <button className="nav-button get-started">Get Started</button>
        </div>
      </div>
    </nav>
  )
}
