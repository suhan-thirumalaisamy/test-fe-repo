import './progress.css'

interface Step {
  id: number
  label: string
  icon: string
}

const steps: Step[] = [
  { id: 1, label: 'Promoter', icon: '👤' },
  { id: 2, label: 'SMS notifications', icon: '📱' },
  { id: 3, label: 'Existing loans', icon: '⏰' },
  { id: 4, label: 'Vernacular', icon: '👥' },
  { id: 5, label: 'Verify & Consent', icon: '✓' },
  { id: 6, label: 'Bank Integration', icon: '🏦' },
  { id: 7, label: 'Applicant Details', icon: '✏️' },
  { id: 8, label: 'Business Details', icon: '💼' },
  { id: 9, label: 'Loan Requirements', icon: '📋' },
  { id: 10, label: 'Guarantors', icon: '👥' },
  { id: 11, label: 'CIDD', icon: '🏷️' },
  { id: 12, label: 'Application fee', icon: '💰' },
  { id: 13, label: 'Review application', icon: '✅' },
]

export default function ApplicationProgress() {
  return (
    <div className="progress-container">
      <h1 className="progress-title">Application Progress</h1>
      <div className="progress-timeline">
        {steps.map((step, index) => (
          <div
            key={step.id}
            className={`progress-step ${index % 2 === 0 ? 'step-left' : 'step-right'}`}
          >
            <div className="step-content">
              <div className="step-icon">{step.icon}</div>
              <div className="step-number">{step.id}</div>
            </div>
            <div className="step-label">{step.label}</div>
            {index < steps.length - 1 && <div className="step-connector"></div>}
          </div>
        ))}
      </div>
    </div>
  )
}
