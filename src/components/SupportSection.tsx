import './support-section.css'

export function SupportSection() {
  return (
    <section className="support-section">
      <div className="support-content">
        <div className="support-main">
          <h3 className="support-title">We've got the support you need.</h3>
          <p className="support-description">
            Revolte support is available via documentation and email, helping teams find guidance or get help quickly.
          </p>
        </div>

        <div className="support-item">
          <h4 className="support-item-title">Facing Issues or Errors?</h4>
          <p className="support-item-description">
            Email us at support@revolte.ai with a brief description of the issue (include your project name if available).
          </p>
        </div>
      </div>
    </section>
  )
}
