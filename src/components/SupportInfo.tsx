import './support-info.css'

export function SupportInfo() {
  return (
    <div className="support-info-container">
      <div className="support-section">
        <h3 className="support-title">We've got the support you need.</h3>
        <p className="support-description">
          Revolte support is available via documentation and email, helping teams
          find guidance or get help quickly.
        </p>
      </div>

      <div className="support-issues-section">
        <h4 className="support-issues-title">Facing Issues or Errors?</h4>
        <p className="support-issues-description">
          Email us at{' '}
          <a href="mailto:support@revolte.ai" className="support-email-link">
            support@revolte.ai
          </a>{' '}
          with a brief description of the issue (include your project name if
          available).
        </p>
      </div>

      <div className="support-cards">
        <div className="support-card">
          <div className="card-icon">📚</div>
          <h4 className="card-title">Documentation</h4>
        </div>

        <div className="support-card">
          <div className="card-icon">💬</div>
          <h4 className="card-title">Community</h4>
        </div>

        <div className="support-card">
          <div className="card-icon">🔧</div>
          <h4 className="card-title">Technical Support</h4>
        </div>
      </div>
    </div>
  )
}
