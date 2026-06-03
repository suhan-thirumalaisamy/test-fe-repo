import './support-section.css'

export default function SupportSection() {
  return (
    <div className="support-section">
      <div className="support-info">
        <h3 className="support-title">Facing Issues or Errors?</h3>
        <p className="support-description">
          Email us at support@revolte.ai with a brief description of the issue (include your project name if available).
        </p>
      </div>

      <div className="support-content">
        <div className="support-text">
          <h3 className="support-heading">We've got the support you need.</h3>
          <p className="support-body">
            Revolte support is available via documentation and email, helping teams find guidance or get help quickly.
          </p>
        </div>

        <div className="support-icons">
          <div className="icon-item">
            <div className="icon-circle">
              <svg className="icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
              </svg>
            </div>
          </div>
          <div className="icon-item">
            <div className="icon-circle">
              <svg className="icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" stroke="currentColor" strokeWidth="2"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
