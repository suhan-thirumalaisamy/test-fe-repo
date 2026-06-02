import './SupportInfo.css'

export default function SupportInfo() {
  return (
    <div className="support-info-wrapper">
      <div className="support-info-container">
        <div className="support-header">
          <h2 className="support-title">We've got the support you need.</h2>
          <p className="support-description">
            Revolte support is available via documentation and email, helping teams find guidance
            or get help quickly.
          </p>
        </div>

        <div className="support-details">
          <div className="support-item">
            <h3 className="support-item-title">Facing Issues or Errors?</h3>
            <p className="support-item-description">
              Email us at <strong>support@revolte.ai</strong> with a brief description of the
              issue (include your project name if available).
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
