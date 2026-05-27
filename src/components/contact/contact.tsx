import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { InputField } from '../design-system'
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
    <div className="contact-page">
      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="navbar-container">
          <div className="navbar-logo">Revolte</div>
          <div className="navbar-menu">
            <a href="#product" className="nav-link">Product</a>
            <a href="#use-cases" className="nav-link">Use Cases</a>
            <a href="#pricing" className="nav-link">Pricing</a>
            <a href="#security" className="nav-link">Security</a>
            <a href="#contact" className="nav-link active">Contact</a>
          </div>
          <div className="navbar-actions">
            <a href="#demo" className="nav-demo-link">Book a Demo</a>
            <button className="nav-get-started-btn">Get Started</button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="contact-container">
        <div className="contact-form-wrapper">
          <h1 className="contact-title">How can we help?</h1>
          
          <form onSubmit={handleSubmit(onSubmit)} className="contact-form">
            {/* Name Fields */}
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

            {/* Contact Fields */}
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

            {/* Message Field */}
            <div className="form-group">
              <label htmlFor="message" className="input-label">
                How can we help?
              </label>
              <textarea
                id="message"
                className={`contact-textarea ${errors.message ? 'textarea-error' : ''}`}
                placeholder="Tell us more about your needs."
                rows={6}
                {...register('message')}
              />
              {errors.message && (
                <span className="input-error">{errors.message.message}</span>
              )}
            </div>

            {/* Confirmation Checkbox */}
            <div className="confirmation-container">
              <input
                id="confirmation"
                type="checkbox"
                className="confirmation-checkbox"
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
              <span className="input-error">{errors.confirmation.message}</span>
            )}

            {/* Submit Button */}
            <div className="submit-container">
              <button
                type="submit"
                className="submit-btn"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Submitting...' : 'Submit'}
              </button>
              <div className="recaptcha-notice">
                <span>Protected by reCAPTCHA</span>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
