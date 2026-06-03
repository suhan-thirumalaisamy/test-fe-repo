import './footer.css'

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-email">
          <a href="mailto:hello@revolte.com" className="email-link">
            hello@revolte.com
          </a>
        </div>

        <div className="footer-socials">
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
            aria-label="LinkedIn"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
              <path d="M2 2h16v16H2V2zm2 2v12h3V4H4zm5 0v12h3V4H9zm5 0v12h3V4h-3z" />
            </svg>
          </a>

          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
            aria-label="Instagram"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
              <path d="M10 2c2.2 0 2.5 0 3.4.1.9 0 1.5.2 2 .4.5.2 1 .5 1.4.9.4.4.7.9.9 1.4.2.5.4 1.1.4 2 .1.9.1 1.2.1 3.4s0 2.5-.1 3.4c0 .9-.2 1.5-.4 2-.2.5-.5 1-.9 1.4-.4.4-.9.7-1.4.9-.5.2-1.1.4-2 .4-.9.1-1.2.1-3.4.1s-2.5 0-3.4-.1c-.9 0-1.5-.2-2-.4-.5-.2-1-.5-1.4-.9-.4-.4-.7-.9-.9-1.4-.2-.5-.4-1.1-.4-2-.1-.9-.1-1.2-.1-3.4s0-2.5.1-3.4c0-.9.2-1.5.4-2 .2-.5.5-1 .9-1.4.4-.4.9-.7 1.4-.9.5-.2 1.1-.4 2-.4.9-.1 1.2-.1 3.4-.1z" />
            </svg>
          </a>

          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
            aria-label="Twitter"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
              <path d="M2 2h16v16H2V2z" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  )
}
