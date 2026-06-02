import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import './ContactForm.css'

const contactFormSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Invalid email address'),
  company: z.string().min(1, 'Company name is required'),
  message: z.string().min(1, 'Please tell us how we can help'),
  privacy: z.boolean().refine((val) => val === true, 'You must accept the privacy policy'),
})

type ContactFormData = z.infer<typeof contactFormSchema>

export function ContactForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
  })

  const onSubmit = async (data: ContactFormData) => {
    try {
      console.log('Contact form submitted:', data)
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))
      console.log('Form submission successful')
    } catch (error) {
      console.error('Form submission failed:', error)
    }
  }

  return (
    <div className="contact-form-container">
      <h2 className="contact-form-title">How can we help?</h2>

      <form onSubmit={handleSubmit(onSubmit)} className="contact-form">
        <div className="form-row">
          <div className="form-field">
            <label htmlFor="firstName" className="form-label">
              First Name
            </label>
            <input
              id="firstName"
              type="text"
              placeholder="Johnny"
              className={`form-input ${errors.firstName ? 'form-input--error' : ''}`}
              {...register('firstName')}
            />
            {errors.firstName && (
              <span className="form-error">{errors.firstName.message}</span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="lastName" className="form-label">
              Last Name
            </label>
            <input
              id="lastName"
              type="text"
              placeholder="Finch"
              className={`form-input ${errors.lastName ? 'form-input--error' : ''}`}
              {...register('lastName')}
            />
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
            <input
              id="email"
              type="email"
              placeholder="Jhonny@revolte.com"
              className={`form-input ${errors.email ? 'form-input--error' : ''}`}
              {...register('email')}
            />
            {errors.email && (
              <span className="form-error">{errors.email.message}</span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="company" className="form-label">
              Company Name
            </label>
            <input
              id="company"
              type="text"
              placeholder="rootquotient"
              className={`form-input ${errors.company ? 'form-input--error' : ''}`}
              {...register('company')}
            />
            {errors.company && (
              <span className="form-error">{errors.company.message}</span>
            )}
          </div>
        </div>

        <div className="form-field form-field--full">
          <label htmlFor="message" className="form-label">
            How can we help?
          </label>
          <textarea
            id="message"
            placeholder="Tell us more about your needs."
            className={`form-textarea ${errors.message ? 'form-textarea--error' : ''}`}
            {...register('message')}
          />
          {errors.message && (
            <span className="form-error">{errors.message.message}</span>
          )}
        </div>

        <div className="form-checkbox-group">
          <input
            id="privacy"
            type="checkbox"
            className="form-checkbox"
            {...register('privacy')}
          />
          <label htmlFor="privacy" className="form-checkbox-label">
            By submitting this, I confirm that I have read and understood the{' '}
            <a href="https://revolte.ai/privacy" target="_blank" rel="noopener noreferrer">
              Privacy Policy
            </a>
          </label>
        </div>
        {errors.privacy && (
          <span className="form-error">{errors.privacy.message}</span>
        )}

        <div className="form-footer">
          <button
            type="submit"
            className="form-submit-btn"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Submitting...' : 'Submit'}
          </button>

          <div className="recaptcha-badge">
            <div className="recaptcha-icon"></div>
            <span className="recaptcha-text">Protected by reCAPTCHA</span>
          </div>
        </div>
      </form>
    </div>
  )
}
