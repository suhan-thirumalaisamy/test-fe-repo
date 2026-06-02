import { Link } from 'react-router-dom'
import './navbar.css'
import '../../../src/styles/tokens.css'

export default function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">
        <div className="navbar-logo-icon" />
        Revolte
      </Link>

      <ul className="navbar-menu">
        <li>
          <a href="#product" className="navbar-menu-item">
            Product
          </a>
        </li>
        <li>
          <a href="#pricing" className="navbar-menu-item">
            Pricing
          </a>
        </li>
        <li>
          <a href="#security" className="navbar-menu-item">
            Security
          </a>
        </li>
        <li>
          <Link to="/contact" className="navbar-menu-item">
            Contact
          </Link>
        </li>
      </ul>

      <div className="navbar-actions">
        <a href="#demo" className="navbar-demo-link">
          Book a Demo
        </a>
        <button className="navbar-get-started-btn">Get Started</button>
      </div>
    </nav>
  )
}
