import {
  TaskSquareIcon,
  ApplicationFeeIcon,
  CIDDIcon,
  GuarantorsIcon,
  LoanRequirementsIcon,
  BusinessDetailsIcon,
  ApplicantDetailsIcon,
  BankIntegrationIcon,
  VerifyConsentIcon,
} from './icons'
import './application-progress.css'

const steps = [
  { number: 1, label: 'Review application', icon: TaskSquareIcon },
  { number: 2, label: 'Application fee', icon: ApplicationFeeIcon },
  { number: 3, label: 'CIDD', icon: CIDDIcon },
  { number: 4, label: 'Guarantors', icon: GuarantorsIcon },
  { number: 5, label: 'Loan Requirements', icon: LoanRequirementsIcon },
  { number: 6, label: 'Business Details', icon: BusinessDetailsIcon },
  { number: 7, label: 'Applicant Details', icon: ApplicantDetailsIcon },
  { number: 8, label: 'Bank Integration', icon: BankIntegrationIcon },
  { number: 9, label: 'Verify & Consent', icon: VerifyConsentIcon },
]

export default function ApplicationProgress() {
  return (
    <div className="application-progress-container">
      <h1 className="application-progress-title">Application Progress</h1>
      <div className="stepper">
        {steps.map((step, index) => {
          const IconComponent = step.icon
          return (
            <div key={step.number} className="step-wrapper">
              <div className="step-content">
                <div className="step-icon-container">
                  <div className="step-icon">
                    <IconComponent />
                  </div>
                  <div className="step-number">{step.number}</div>
                </div>
                <div className="step-label">{step.label}</div>
              </div>
              {index < steps.length - 1 && <div className="step-connector"></div>}
            </div>
          )
        })}
      </div>
    </div>
  )
}
