import type { ReactNode } from 'react'

interface ProgressStepProps {
  stepNumber: number
  label: string
  icon?: ReactNode
  isActive: boolean
  isCompleted: boolean
}

export function ProgressStep({
  stepNumber,
  label,
  icon,
  isActive,
  isCompleted,
}: ProgressStepProps) {
  return (
    <div className={`progress-step ${isActive ? 'progress-step--active' : ''} ${isCompleted ? 'progress-step--completed' : ''}`}>
      <div className="progress-step__circle">
        {icon ? (
          <div className="progress-step__icon">{icon}</div>
        ) : (
          <span className="progress-step__number">{stepNumber}</span>
        )}
      </div>
      <div className="progress-step__label">{label}</div>
    </div>
  )
}
