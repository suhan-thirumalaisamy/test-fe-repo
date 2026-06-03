import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { InputField } from '../design-system'
import { Navbar } from '../navbar/Navbar'
import { SupportInfo } from './SupportInfo'
import { Footer } from './Footer'
import { contactSchema, type ContactFormData } from './schemas'
import './contact.css'

export default function Contact() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = async (data: ContactFormData) => {
    try {
      console.log('Contact form submitted:', data)
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))
      console.log('Contact form submitted successfully')
      reset()
    } catch (error) {
      console.error('Contact form submission failed:', error)
    }
  }

  return (
    <div className="contact-page">
      <Navbar />

      <main className="contact-main">
        <div className="contact-container">
          <div className="contact-left">
            <SupportInfo />
          </div>

          <div className="contact-right">
            <div className="contact-form-wrapper">
              <h1 className="contact-title">How can we help?</h1>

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

                <InputField
                  id="message"
                  label="How can we help?"
                  placeholder="Tell us more about your needs."
                  error={errors.message}
                  {...register('message')}
                />

                <div className="form-checkbox-group">
                  <input
                    type="checkbox"
                    id="confirmation"
                    className="form-checkbox"
                    {...register('confirmation')}
                  />
                  <label htmlFor="confirmation" className="checkbox-label">
                    By submitting this, I confirm that I have read and understood the{' '}
                    <a href="/privacy" className="privacy-link">
                      Privacy Policy
                    </a>
                  </label>
                </div>
                {errors.confirmation && (
                  <span className="form-error">{errors.confirmation.message}</span>
                )}

                <div className="recaptcha-notice">
                  <span className="recaptcha-icon">🔒</span>
                  <span className="recaptcha-text">Protected by reCAPTCHA</span>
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
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
