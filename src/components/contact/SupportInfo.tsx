import './support-info.css'
import '../../../src/styles/tokens.css'

export default function SupportInfo() {
  return (
    <div className="support-info-wrapper">
      {/* Main Support Section */}
      <div className="support-section">
        <h2 className="support-title">We've got the support you need.</h2>
        <p className="support-description">
          Revolte support is available via documentation and email, helping teams find guidance or get help quickly.
        </p>
      </div>

      {/* Issues Section */}
      <div className="support-section">
        <h3 className="support-issues-title">Facing Issues or Errors?</h3>
        <p className="support-issues-description">
          Email us at <strong>support@revolte.ai</strong> with a brief description of the issue (include your project name if available).
        </p>
      </div>

      {/* Social Links */}
      <div className="support-socials">
        <div className="social-item">
          <div className="social-icon">
            <div className="social-icon-inner" />
          </div>
          <span className="social-text">GitHub</span>
        </div>
        <div className="social-item">
          <div className="social-icon">
            <div className="social-icon-inner" />
          </div>
          <span className="social-text">Reddit</span>
        </div>
      </div>
    </div>
  )
}
