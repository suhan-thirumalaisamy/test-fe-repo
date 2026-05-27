import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { contactSchema, type ContactFormData } from './schemas'
import './contact.css'

export default function Contact() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = async (data: ContactFormData) => {
    try {
      console.log('Contact form submission:', data)
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))
      console.log('Contact form submitted successfully')
    } catch (error) {
      console.error('Contact form submission failed:', error)
    }
  }

  return (
    <div className="contact-container">
      <div className="contact-box">
        <h1 className="contact-title">How can we help?</h1>
        
        <form onSubmit={handleSubmit(onSubmit)} className="contact-form">
          <div className="form-row">
            <div className="form-field">
              <label htmlFor="firstName" className="form-label">
                First Name
              </label>
              <div className="form-input-container">
                <input
                  id="firstName"
                  type="text"
                  placeholder="Johnny"
                  className={`form-input ${errors.firstName ? 'form-input--error' : ''}`}
                  {...register('firstName')}
                />
              </div>
              {errors.firstName && (
                <span className="form-error">{errors.firstName.message}</span>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="lastName" className="form-label">
                Last Name
              </label>
              <div className="form-input-container">
                <input
                  id="lastName"
                  type="text"
                  placeholder="Finch"
                  className={`form-input ${errors.lastName ? 'form-input--error' : ''}`}
                  {...register('lastName')}
                />
              </div>
              {errors.lastName && (
                <span className="form-error">{errors.lastName.message}</span>
              )}
            </div>
          </div>

          <div className="form-row">
            <div className="form-field">
              <label htmlFor="email" className="form-label">
                Email ID
              </label>
              <div className="form-input-container">
                <input
                  id="email"
                  type="email"
                  placeholder="Jhonny@revolte.com"
                  className={`form-input ${errors.email ? 'form-input--error' : ''}`}
                  {...register('email')}
                />
              </div>
              {errors.email && (
                <span className="form-error">{errors.email.message}</span>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="company" className="form-label">
                Company Name
              </label>
              <div className="form-input-container">
                <input
                  id="company"
                  type="text"
                  placeholder="rootquotient"
                  className={`form-input ${errors.company ? 'form-input--error' : ''}`}
                  {...register('company')}
                />
              </div>
              {errors.company && (
                <span className="form-error">{errors.company.message}</span>
              )}
            </div>
          </div>

          <div className="form-field full-width">
            <label htmlFor="message" className="form-label">
              How can we help?
            </label>
            <div className="form-input-container textarea-container">
              <textarea
                id="message"
                placeholder="Tell us more about your needs."
                className={`form-textarea ${errors.message ? 'form-input--error' : ''}`}
                {...register('message')}
              />
            </div>
            {errors.message && (
              <span className="form-error">{errors.message.message}</span>
            )}
          </div>

          <div className="form-confirmation">
            <input
              id="confirmation"
              type="checkbox"
              className="form-checkbox"
              {...register('confirmation')}
            />
            <label htmlFor="confirmation" className="confirmation-text">
              By submitting this, I confirm that I have read and understood the{' '}
              <a href="https://revolte.ai/privacy" target="_blank" rel="noopener noreferrer">
                Privacy Policy
              </a>
            </label>
          </div>
          {errors.confirmation && (
            <span className="form-error">{errors.confirmation.message}</span>
          )}

          <div className="form-submit-wrapper">
            <button
              type="submit"
              className="form-submit-btn"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Submitting...' : 'Submit'}
            </button>
            <div className="recaptcha-badge">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M8 0C3.58 0 0 3.58 0 8s3.58 8 8 8 8-3.58 8-8-3.58-8-8-8zm0 14c-3.31 0-6-2.69-6-6s2.69-6 6-6 6 2.69 6 6-2.69 6-6 6z" fill="currentColor"/>
              </svg>
              <span>Protected by reCAPTCHA</span>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}