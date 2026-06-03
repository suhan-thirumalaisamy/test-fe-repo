export function Footer() {
  return (
    <footer className="contact-footer">
      <div className="footer-content">
        <div className="footer-section">
          <p className="footer-text">Follow us on social media</p>
          <div className="social-links">
            <a href="https://linkedin.com" className="social-link" aria-label="LinkedIn">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                <path d="M2 2h16v16H2z" stroke="currentColor" strokeWidth="1.5" fill="none" />
              </svg>
            </a>
            <a href="https://instagram.com" className="social-link" aria-label="Instagram">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5" fill="none" />
              </svg>
            </a>
            <a href="https://github.com" className="social-link" aria-label="GitHub">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                <path d="M2 2h16v16H2z" stroke="currentColor" strokeWidth="1.5" fill="none" />
              </svg>
            </a>
            <a href="https://reddit.com" className="social-link" aria-label="Reddit">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5" fill="none" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
