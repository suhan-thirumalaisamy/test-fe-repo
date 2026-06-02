import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { InputField } from '../design-system'
import { contactSchema, type ContactFormData } from './schemas'
import './ContactForm.css'

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = async (data: ContactFormData) => {
    try {
      console.log('Contact form submitted:', data)
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))
      console.log('Contact form submission successful')
    } catch (error) {
      console.error('Contact form submission failed:', error)
    }
  }

  return (
    <div className="contact-form-wrapper">
      <div className="contact-form-container">
        <h2 className="form-title">How can we help?</h2>

        <form onSubmit={handleSubmit(onSubmit)} className="contact-form">
          <div className="form-row">
            <InputField
              id="firstName"
              label="First Name"
              type="text"
              placeholder="Johnny"
              error={errors.firstName}
              {...register('firstName')}
            />

            <InputField
              id="lastName"
              label="Last Name"
              type="text"
              placeholder="Finch"
              error={errors.lastName}
              {...register('lastName')}
            />
          </div>

          <div className="form-row">
            <InputField
              id="email"
              label="Email ID"
              type="email"
              placeholder="Jhonny@revolte.com"
              error={errors.email}
              {...register('email')}
            />

            <InputField
              id="company"
              label="Company Name"
              type="text"
              placeholder="rootquotient"
              error={errors.company}
              {...register('company')}
            />
          </div>

          <div className="form-full-width">
            <InputField
              id="help"
              label="How can we help?"
              type="text"
              placeholder="Tell us more about your needs."
              error={errors.help}
              {...register('help')}
            />
          </div>

          <div className="form-confirmation">
            <input
              type="checkbox"
              id="confirmation"
              className="confirmation-checkbox"
              {...register('confirmation')}
            />
            <label htmlFor="confirmation" className="confirmation-label">
              By submitting this, I confirm that I have read and understood the{' '}
              <a href="https://revolte.ai/privacy" target="_blank" rel="noopener noreferrer">
                Privacy Policy
              </a>
            </label>
            {errors.confirmation && (
              <span className="confirmation-error">{errors.confirmation.message}</span>
            )}
          </div>

          <div className="form-submit-row">
            <button type="submit" className="submit-button" disabled={isSubmitting}>
              {isSubmitting ? 'Submitting...' : 'Submit'}
            </button>

            <div className="recaptcha-badge">
              <span className="recaptcha-text">Protected by reCAPTCHA</span>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
