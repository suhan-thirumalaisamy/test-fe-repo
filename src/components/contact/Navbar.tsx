import { Link } from 'react-router-dom'
import './navbar.css'

export default function Navbar() {
  return (
    <nav className="contact-navbar">
      <div className="navbar-container">
        <div className="navbar-logo">
          <span className="logo-text">Revolte</span>
        </div>
        
        <div className="navbar-menu">
          <Link to="/" className="nav-link">Product</Link>
          <Link to="/" className="nav-link">Use Cases</Link>
          <Link to="/" className="nav-link">Pricing</Link>
          <Link to="/" className="nav-link">Security</Link>
          <Link to="/contact" className="nav-link active">Contact</Link>
        </div>

        <div className="navbar-actions">
          <a href="#" className="nav-link">Book a Demo</a>
          <Link to="/auth/login" className="get-started-btn">Get Started</Link>
        </div>
      </div>
    </nav>
  )
}
