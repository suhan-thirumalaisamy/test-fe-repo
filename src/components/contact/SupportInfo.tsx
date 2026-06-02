import './support-info.css'

export function SupportInfo() {
  return (
    <div className="support-info">
      <div className="support-info__header">
        <h3 className="support-info__title">We've got the support you need.</h3>
        <p className="support-info__description">
          Revolte support is available via documentation and email, helping teams find guidance or get help quickly.
        </p>
      </div>

      <div className="support-info__issues">
        <h4 className="support-info__issues-title">Facing Issues or Errors?</h4>
        <p className="support-info__issues-description">
          Email us at <strong>support@revolte.ai</strong> with a brief description of the issue (include your project name if available).
        </p>
      </div>
    </div>
  )
}
