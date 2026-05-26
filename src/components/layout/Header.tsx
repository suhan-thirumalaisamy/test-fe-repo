import { Link } from 'react-router-dom'
import './header.css'

export function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="header-logo">
          <span className="logo-text">Sample App</span>
        </Link>
        <nav className="header-nav">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/dashboard" className="nav-link">Dashboard</Link>
          <Link to="/about" className="nav-link">About</Link>
          <Link to="/auth/login" className="nav-link nav-link--primary">Login</Link>
        </nav>
      </div>
    </header>
  )
}
