export interface Step {
  id: number
  icon: string
  label: string
}

export const applicationSteps: Step[] = [
  { id: 1, icon: 'verify', label: 'Verify & Consent' },
  { id: 2, icon: 'bank', label: 'Bank Integration' },
  { id: 3, icon: 'user-edit', label: 'Applicant Details' },
  { id: 4, icon: 'briefcase', label: 'Business Details' },
  { id: 5, icon: 'clipboard-text', label: 'Loan Requirements' },
  { id: 6, icon: 'profile-2user', label: 'Guarantors' },
  { id: 7, icon: 'tag-user', label: 'CIDD' },
  { id: 8, icon: 'bank', label: 'Application fee' },
  { id: 9, icon: 'task-square', label: 'Review application' },
]
