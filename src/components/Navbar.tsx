import './Navbar.css'

export function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <svg className="navbar-logo-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
        </svg>
        <span className="navbar-logo-text">Revolte</span>
      </div>
      
      <div className="navbar-menu">
        <a href="#product" className="navbar-link">Product</a>
        <a href="#use-cases" className="navbar-link">Use Cases</a>
        <a href="#pricing" className="navbar-link">Pricing</a>
        <a href="#security" className="navbar-link">Security</a>
        <a href="#contact" className="navbar-link navbar-link--active">Contact</a>
      </div>
      
      <div className="navbar-actions">
        <a href="#demo" className="navbar-demo-link">Book a Demo</a>
        <button className="navbar-cta">Get Started</button>
      </div>
    </nav>
  )
}
