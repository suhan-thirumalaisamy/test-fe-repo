import { Link } from 'react-router-dom'
import './navbar.css'

export default function NavBar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <span className="logo-icon">R</span>
          <span className="logo-text">evolte</span>
        </Link>

        <div className="navbar-menu">
          <Link to="/" className="nav-link">
            Product
          </Link>
          <div className="nav-item-with-dropdown">
            <span className="nav-link">Use Cases</span>
            <svg className="dropdown-icon" width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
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
          <Link to="/" className="nav-link">
            Book a Demo
          </Link>
          <button className="get-started-btn">Get Started</button>
        </div>
      </div>
    </nav>
  )
}
