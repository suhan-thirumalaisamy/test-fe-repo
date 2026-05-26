import { applicationSteps } from './steps'
import './application-progress.css'

function IconPlaceholder({ icon }: { icon: string }) {
  const iconMap: Record<string, string> = {
    verify: '✓',
    bank: '🏦',
    'user-edit': '👤',
    briefcase: '💼',
    'clipboard-text': '📋',
    'profile-2user': '👥',
    'tag-user': '🏷️',
    'task-square': '✅',
  }

  return (
    <div className="step-icon">
      {iconMap[icon] || '•'}
    </div>
  )
}

export default function ApplicationProgress() {
  return (
    <div className="application-progress-container">
      <h1 className="progress-title">Application Progress</h1>
      <div className="progress-divider"></div>
      
      <div className="steps-grid">
        {applicationSteps.map((step) => (
          <div key={step.id} className="step-item">
            <div className="step-number">{step.id}</div>
            <IconPlaceholder icon={step.icon} />
            <div className="step-label">{step.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
