import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { InputField } from '../design-system'
import './contact-form.css'

const contactSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Invalid email address'),
  company: z.string().min(1, 'Company name is required'),
  message: z.string().min(1, 'Message is required'),
  privacy: z.boolean().refine((val) => val === true, {
    message: 'You must accept the privacy policy',
  }),
})

type ContactFormData = z.infer<typeof contactSchema>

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
    <div className="contact-form-container">
      <h2 className="contact-form-title">How can we help?</h2>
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

        <div className="form-group">
          <label htmlFor="message" className="form-label">
            How can we help?
          </label>
          <textarea
            id="message"
            className={`form-textarea ${errors.message ? 'form-textarea--error' : ''}`}
            placeholder="Tell us more about your needs."
            rows={6}
            {...register('message')}
          />
          {errors.message && (
            <span className="form-error">{errors.message.message}</span>
          )}
        </div>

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
          {errors.privacy && (
            <span className="form-error">{errors.privacy.message}</span>
          )}
        </div>

        <div className="form-submit-row">
          <button
            type="submit"
            className="form-submit-btn"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Submitting...' : 'Submit'}
          </button>
          <div className="recaptcha-badge">
            <svg className="recaptcha-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
            </svg>
            <span className="recaptcha-text">Protected by reCAPTCHA</span>
          </div>
        </div>
      </form>
    </div>
  )
}
