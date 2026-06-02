import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { contactSchema, type ContactFormData } from './schemas'
import './contact-form.css'
import '../../../src/styles/tokens.css'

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
      <h1 className="contact-form-title">How can we help?</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="form-container">
        {/* Name Fields Row */}
        <div className="form-fields-row">
          <div className="form-field">
            <label htmlFor="firstName" className="form-label">
              First Name
            </label>
            <input
              id="firstName"
              type="text"
              className="form-input"
              placeholder="Enter your first name"
              {...register('firstName')}
            />
            {errors.firstName && (
              <span style={{ color: '#ff6b6b', fontSize: '12px' }}>
                {errors.firstName.message}
              </span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="lastName" className="form-label">
              Last Name
            </label>
            <input
              id="lastName"
              type="text"
              className="form-input"
              placeholder="Enter your last name"
              {...register('lastName')}
            />
            {errors.lastName && (
              <span style={{ color: '#ff6b6b', fontSize: '12px' }}>
                {errors.lastName.message}
              </span>
            )}
          </div>
        </div>

        {/* Contact Fields Row */}
        <div className="form-fields-row">
          <div className="form-field">
            <label htmlFor="email" className="form-label">
              Email ID
            </label>
            <input
              id="email"
              type="email"
              className="form-input"
              placeholder="Enter your email"
              {...register('email')}
            />
            {errors.email && (
              <span style={{ color: '#ff6b6b', fontSize: '12px' }}>
                {errors.email.message}
              </span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="company" className="form-label">
              Company Name
            </label>
            <input
              id="company"
              type="text"
              className="form-input"
              placeholder="Enter your company name"
              {...register('company')}
            />
            {errors.company && (
              <span style={{ color: '#ff6b6b', fontSize: '12px' }}>
                {errors.company.message}
              </span>
            )}
          </div>
        </div>

        {/* Help Field */}
        <div className="form-field form-field-full">
          <label htmlFor="help" className="form-label">
            How can we help?
          </label>
          <textarea
            id="help"
            className="form-textarea"
            placeholder="Describe how we can help you"
            {...register('help')}
          />
          {errors.help && (
            <span style={{ color: '#ff6b6b', fontSize: '12px' }}>
              {errors.help.message}
            </span>
          )}
        </div>

        {/* Confirmation Checkbox */}
        <div className="form-confirmation">
          <input
            id="privacy"
            type="checkbox"
            className="form-checkbox"
            {...register('privacy')}
          />
          <label htmlFor="privacy" className="form-confirmation-text">
            By submitting this, I confirm that I have read and understood the{' '}
            <a href="https://revolte.ai/privacy" target="_blank" rel="noopener noreferrer">
              Privacy Policy
            </a>
          </label>
        </div>
        {errors.privacy && (
          <span style={{ color: '#ff6b6b', fontSize: '12px' }}>
            {errors.privacy.message}
          </span>
        )}

        {/* Submit Button and reCAPTCHA */}
        <div className="form-actions">
          <button
            type="submit"
            className="form-submit-btn"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Submitting...' : 'Submit'}
          </button>

          <div className="recaptcha-badge">
            <div className="recaptcha-icon" />
            <span className="recaptcha-text">Protected by reCAPTCHA</span>
          </div>
        </div>
      </form>
    </div>
  )
}
