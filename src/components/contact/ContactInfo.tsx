import './ContactInfo.css'

export function ContactInfo() {
  return (
    <div className="contact-info">
      <div className="contact-info-content">
        <h2 className="contact-info-title">We've got the support you need.</h2>
        <p className="contact-info-description">
          Revolte support is available via documentation and email, helping teams find guidance or get help quickly.
        </p>
      </div>

      <div className="support-section">
        <h3 className="support-title">Facing Issues or Errors?</h3>
        <p className="support-description">
          Email us at <strong>support@revolte.ai</strong> with a brief description of the issue (include your project name if available).
        </p>
      </div>
    </div>
  )
}
