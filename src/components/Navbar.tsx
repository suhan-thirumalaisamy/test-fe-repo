import { Link } from 'react-router-dom'
import './navbar.css'

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <span className="navbar-logo-text">Revolte</span>
      </div>
      <div className="navbar-menu">
        <Link to="/" className="navbar-link">
          Product
        </Link>
        <Link to="/" className="navbar-link">
          Use Cases
        </Link>
        <Link to="/" className="navbar-link">
          Pricing
        </Link>
        <Link to="/" className="navbar-link">
          Security
        </Link>
        <Link to="/contact" className="navbar-link navbar-link--active">
          Contact
        </Link>
      </div>
      <div className="navbar-actions">
        <button className="navbar-demo-btn">Book a Demo</button>
        <button className="navbar-started-btn">Get Started</button>
      </div>
    </nav>
  )
}
