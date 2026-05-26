import { useState } from 'react'
import { ProgressStep } from './ProgressStep'
import './progress.css'

const STEPS = [
  { number: 1, label: 'Promoter' },
  { number: 2, label: 'SMS notifications' },
  { number: 3, label: 'Existing loans' },
  { number: 4, label: 'Vernacular' },
  { number: 5, label: 'Verify & Consent' },
  { number: 6, label: 'Bank Integration' },
  { number: 7, label: 'Applicant Details' },
  { number: 8, label: 'Business Details' },
  { number: 9, label: 'Loan Requirements' },
]

interface ApplicationProgressProps {
  currentStep?: number
}

export function ApplicationProgress({ currentStep = 1 }: ApplicationProgressProps) {
  const [activeStep] = useState(currentStep)

  return (
    <div className="application-progress">
      <h1 className="application-progress__title">Application Progress</h1>
      <div className="application-progress__container">
        <div className="progress-line"></div>
        <div className="progress-steps">
          {STEPS.map((step) => (
            <ProgressStep
              key={step.number}
              stepNumber={step.number}
              label={step.label}
              isActive={step.number === activeStep}
              isCompleted={step.number < activeStep}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
