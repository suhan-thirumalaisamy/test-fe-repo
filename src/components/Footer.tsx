import './footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-background"></div>

        <div className="footer-content">
          <div className="footer-section">
            <h3 className="footer-title">Product</h3>
            <ul className="footer-links">
              <li>
                <a href="/">Features</a>
              </li>
              <li>
                <a href="/">Pricing</a>
              </li>
              <li>
                <a href="/">Security</a>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h3 className="footer-title">Company</h3>
            <ul className="footer-links">
              <li>
                <a href="/">About</a>
              </li>
              <li>
                <a href="/">Blog</a>
              </li>
              <li>
                <a href="/">Careers</a>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h3 className="footer-title">Resources</h3>
            <ul className="footer-links">
              <li>
                <a href="/">Documentation</a>
              </li>
              <li>
                <a href="/">API Reference</a>
              </li>
              <li>
                <a href="/">Support</a>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h3 className="footer-title">Legal</h3>
            <ul className="footer-links">
              <li>
                <a href="/">Privacy Policy</a>
              </li>
              <li>
                <a href="/">Terms of Service</a>
              </li>
              <li>
                <a href="/">Cookie Policy</a>
              </li>
            </ul>
          </div>

          <div className="footer-section social-section">
            <h3 className="footer-title">Follow Us</h3>
            <div className="social-links">
              <a href="/" className="social-link" aria-label="GitHub">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M10 0C4.477 0 0 4.477 0 10c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.868-.013-1.703-2.782.603-3.369-1.343-3.369-1.343-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.547 2.914 1.182.092-.92.35-1.548.636-1.904-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0110 4.722c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C17.138 18.163 20 14.413 20 10c0-5.523-4.477-10-10-10z" />
                </svg>
              </a>
              <a href="/" className="social-link" aria-label="LinkedIn">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M18.5 0h-17C.67 0 0 .67 0 1.5v17C0 19.33.67 20 1.5 20h17c.83 0 1.5-.67 1.5-1.5v-17C20 .67 19.33 0 18.5 0zM6 17H3V8h3v9zm-1.5-10.27c-.96 0-1.74-.78-1.74-1.74s.78-1.74 1.74-1.74 1.74.78 1.74 1.74-.78 1.74-1.74 1.74zM17 17h-3v-4.74c0-1.13-.04-2.59-1.58-2.59-1.59 0-1.83 1.24-1.83 2.52V17h-3V8h2.88v1.24h.04c.4-.76 1.38-1.56 2.84-1.56 3.04 0 3.6 2 3.6 4.6V17z" />
                </svg>
              </a>
              <a href="/" className="social-link" aria-label="Twitter">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M19.633 5.409c.014.195.014.39.014.585 0 5.987-4.557 12.897-12.897 12.897-2.565 0-4.95-.75-6.955-2.044.355.042.71.056 1.078.056 2.125 0 4.084-.722 5.644-1.94-1.987-.042-3.66-1.35-4.238-3.15.278.042.556.07.848.07.411 0 .82-.056 1.216-.16-2.078-.42-3.64-2.254-3.64-4.452v-.056c.613.34 1.32.556 2.07.585-1.22-.815-2.022-2.21-2.022-3.787 0-.833.224-1.612.615-2.282 2.237 2.76 5.585 4.577 9.358 4.773-.077-.34-.12-.694-.12-1.05 0-2.51 2.022-4.56 4.56-4.56 1.31 0 2.49.553 3.32 1.44 1.035-.203 2.008-.585 2.884-1.107-.34 1.065-1.065 1.96-2.008 2.526.918-.1 1.793-.354 2.606-.715-.612.918-1.386 1.722-2.27 2.37z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">© 2024 Revolte. All rights reserved.</p>
          <div className="footer-bottom-links">
            <a href="/">Privacy</a>
            <a href="/">Terms</a>
            <a href="/">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
