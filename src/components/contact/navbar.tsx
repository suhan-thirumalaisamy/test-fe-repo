import './navbar.css'

export default function Navbar() {
  return (
    <nav className="contact-navbar">
      <div className="navbar-logo">
        <svg className="logo-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
        </svg>
        <span className="logo-text">Revolte</span>
      </div>

      <div className="navbar-menu">
        <a href="#product" className="menu-item">Product</a>
        <div className="menu-item-group">
          <a href="#use-cases" className="menu-item">Use Cases</a>
          <svg className="dropdown-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <a href="#pricing" className="menu-item">Pricing</a>
        <a href="#security" className="menu-item">Security</a>
        <a href="#contact" className="menu-item active">Contact</a>
      </div>

      <div className="navbar-actions">
        <a href="#demo" className="demo-link">Book a Demo</a>
        <button className="get-started-btn">Get Started</button>
      </div>
    </nav>
  )
}
