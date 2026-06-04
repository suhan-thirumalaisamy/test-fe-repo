import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { InputField } from './design-system'
import './contact-form.css'

const contactSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Invalid email address'),
  company: z.string().min(1, 'Company is required'),
  help: z.string().min(1, 'Please describe how we can help'),
  recaptcha: z.boolean().refine((val) => val === true, {
    message: 'Please confirm you are not a robot',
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
      console.log('Form submitted successfully')
    } catch (error) {
      console.error('Form submission failed:', error)
    }
  }

  return (
    <div className="contact-form-wrapper">
      <div className="form-container">
        <h2 className="form-title">How can we help?</h2>

        <form onSubmit={handleSubmit(onSubmit)} className="contact-form">
          <div className="form-section">
            <div className="name-fields-container">
              <InputField
                id="firstName"
                label="First Name"
                type="text"
                placeholder="John"
                error={errors.firstName}
                {...register('firstName')}
              />
              <InputField
                id="lastName"
                label="Last Name"
                type="text"
                placeholder="Doe"
                error={errors.lastName}
                {...register('lastName')}
              />
            </div>

            <div className="contact-fields-container">
              <InputField
                id="email"
                label="Email"
                type="email"
                placeholder="john@example.com"
                error={errors.email}
                {...register('email')}
              />
              <InputField
                id="company"
                label="Company"
                type="text"
                placeholder="Your company"
                error={errors.company}
                {...register('company')}
              />
            </div>

            <InputField
              id="help"
              label="How can we help?"
              as="textarea"
              placeholder="Tell us more about your needs..."
              error={errors.help}
              {...register('help')}
            />
          </div>

          <div className="recaptcha-container">
            <div className="checkbox-wrapper">
              <input
                type="checkbox"
                id="recaptcha"
                className="recaptcha-checkbox"
                {...register('recaptcha')}
              />
              <label htmlFor="recaptcha" className="recaptcha-label">
                I'm not a robot
              </label>
            </div>
            <div className="recaptcha-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"
                  fill="currentColor"
                />
              </svg>
            </div>
            {errors.recaptcha && (
              <span className="recaptcha-error">{errors.recaptcha.message}</span>
            )}
          </div>

          <div className="confirmation-container">
            <input
              type="checkbox"
              id="confirmation"
              className="confirmation-checkbox"
              disabled
            />
            <label htmlFor="confirmation" className="confirmation-label">
              By submitting this form, you agree to our terms and privacy policy
            </label>
          </div>

          <div className="submit-container">
            <button
              type="submit"
              className="submit-btn"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
