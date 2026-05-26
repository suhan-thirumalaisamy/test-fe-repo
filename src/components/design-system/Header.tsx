import { Link } from 'react-router-dom'
import './header.css'

interface HeaderProps {
  isLoggedIn?: boolean
  onLogout?: () => void
}

export function Header({ isLoggedIn = false, onLogout }: HeaderProps) {
  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="header-logo">
          App
        </Link>
        <nav className="header-nav">
          <Link to="/" className="nav-link">
            Home
          </Link>
          {isLoggedIn ? (
            <>
              <Link to="/dashboard" className="nav-link">
                Dashboard
              </Link>
              <button className="nav-link nav-logout" onClick={onLogout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/auth/login" className="nav-link">
                Login
              </Link>
              <Link to="/auth/signup" className="nav-link nav-signup">
                Sign Up
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}
