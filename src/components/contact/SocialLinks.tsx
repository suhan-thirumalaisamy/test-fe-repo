import './SocialLinks.css'

interface SocialLink {
  name: string
  url: string
  icon: string
}

const socialLinks: SocialLink[] = [
  { name: 'LinkedIn', url: 'https://linkedin.com', icon: 'linkedin' },
  { name: 'GitHub', url: 'https://github.com', icon: 'github' },
  { name: 'Instagram', url: 'https://instagram.com', icon: 'instagram' },
  { name: 'Reddit', url: 'https://reddit.com', icon: 'reddit' },
]

export function SocialLinks() {
  return (
    <div className="social-links">
      <p className="social-links__label">Follow us on social</p>
      <div className="social-links__container">
        {socialLinks.map((link) => (
          <a
            key={link.name}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="social-links__item"
            aria-label={link.name}
            title={link.name}
          >
            <svg className="social-links__icon" viewBox="0 0 24 24" fill="currentColor">
              <circle cx="12" cy="12" r="10" opacity="0.1" />
            </svg>
          </a>
        ))}
      </div>
    </div>
  )
}
