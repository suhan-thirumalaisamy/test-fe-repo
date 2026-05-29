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
    <div className="contact-page">
      {/* Navigation Bar */}
      <nav className="nav-bar">
        <div className="nav-menu">
          <a href="#product" className="nav-link">Product</a>
          <a href="#use-cases" className="nav-link">Use Cases</a>
          <a href="#pricing" className="nav-link">Pricing</a>
          <a href="#security" className="nav-link">Security</a>
          <a href="#contact" className="nav-link active">Contact</a>
        </div>
        <div className="nav-actions">
          <a href="#demo" className="nav-link">Book a Demo</a>
          <button className="get-started-btn">Get Started</button>
        </div>
      </nav>

      <div className="contact-container">
        {/* Left Section - Support Info */}
        <div className="contact-left">
          <div className="support-info">
            <h2 className="support-title">How can we help?</h2>
            <p className="support-description">
              Have questions about Revolte? Our team is here to help you get started.
            </p>
          </div>

          {/* Social Links */}
          <div className="social-section">
            <h3 className="social-title">Connect with us</h3>
            <div className="social-links">
              <a href="https://github.com" className="social-link" aria-label="GitHub">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </a>
              <a href="https://linkedin.com" className="social-link" aria-label="LinkedIn">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"/>
                </svg>
              </a>
              <a href="https://twitter.com" className="social-link" aria-label="Twitter">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2s9 5 20 5a9.5 9.5 0 00-9-5.5c4.75 2.25 7-7 7-7a10.6 10.6 0 01-9-5.5z"/>
                </svg>
              </a>
              <a href="https://instagram.com" className="social-link" aria-label="Instagram">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" fill="none" stroke="currentColor" strokeWidth="2"/>
                  <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" fill="none" stroke="currentColor" strokeWidth="2"/>
                  <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor"/>
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Right Section - Contact Form */}
        <div className="contact-right">
          <form className="contact-form" onSubmit={handleSubmit(onSubmit)}>
            <h1 className="form-title">How can we help?</h1>

            {/* Name Fields */}
            <div className="form-row">
              <div className="form-field">
                <label htmlFor="firstName" className="form-label">First Name</label>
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
                <label htmlFor="lastName" className="form-label">Last Name</label>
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

            {/* Contact Fields */}
            <div className="form-row">
              <div className="form-field">
                <label htmlFor="email" className="form-label">Email ID</label>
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
                <label htmlFor="company" className="form-label">Company Name</label>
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

            {/* Help Field */}
            <div className="form-field full-width">
              <label htmlFor="message" className="form-label">How can we help?</label>
              <textarea
                id="message"
                placeholder="Tell us more about your needs."
                className={`form-textarea ${errors.message ? 'form-input--error' : ''}`}
                {...register('message')}
              />
              {errors.message && (
                <span className="form-error">{errors.message.message}</span>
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
              <label htmlFor="privacy" className="confirmation-text">
                By submitting this, I confirm that I have read and understood the{' '}
                <a href="https://revolte.ai/privacy" className="privacy-link">Privacy Policy</a>
              </label>
            </div>

            {/* reCAPTCHA */}
            <div className="recaptcha-container">
              <div className="recaptcha-icon"></div>
              <span className="recaptcha-text">Protected by reCAPTCHA</span>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="submit-btn"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Submitting...' : 'Submit'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}