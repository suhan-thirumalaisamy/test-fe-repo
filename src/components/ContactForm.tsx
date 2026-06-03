import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { InputField } from './design-system'
import './contact-form.css'

const contactFormSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Invalid email address'),
  company: z.string().min(1, 'Company name is required'),
  message: z.string().min(1, 'Please tell us how we can help'),
  privacy: z.boolean().refine((val) => val === true, {
    message: 'You must accept the privacy policy',
  }),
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
        <div className="form-section">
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
        </div>

        <div className="form-section">
          <InputField
            id="message"
            label="How can we help?"
            placeholder="Tell us more about your needs."
            error={errors.message}
            {...register('message')}
          />
        </div>

        <div className="form-section">
          <div className="checkbox-group">
            <input
              type="checkbox"
              id="privacy"
              className="checkbox-input"
              {...register('privacy')}
            />
            <label htmlFor="privacy" className="checkbox-label">
              By submitting this, I confirm that I have read and understood the Privacy Policy
            </label>
          </div>
          {errors.privacy && (
            <span className="form-error">{errors.privacy.message}</span>
          )}
        </div>

        <div className="form-section">
          <div className="recaptcha-notice">
            <svg className="recaptcha-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" stroke="currentColor" strokeWidth="2" />
            </svg>
            <span className="recaptcha-text">Protected by reCAPTCHA</span>
          </div>
        </div>

        <button
          type="submit"
          className="submit-button"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Submitting...' : 'Submit'}
        </button>
      </form>
    </div>
  )
}
