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
      console.log('Contact form submitted:', data)
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))
      console.log('Contact form submission successful')
    } catch (error) {
      console.error('Contact form submission failed:', error)
    }
  }

  return (
    <div className="contact-page">
      {/* Navigation Bar */}
      <nav className="contact-nav">
        <div className="nav-content">
          <div className="nav-logo">Revolte</div>
          <div className="nav-menu">
            <a href="#product" className="nav-link">Product</a>
            <a href="#use-cases" className="nav-link">Use Cases</a>
            <a href="#pricing" className="nav-link">Pricing</a>
            <a href="#security" className="nav-link">Security</a>
            <a href="#contact" className="nav-link active">Contact</a>
          </div>
          <div className="nav-actions">
            <button className="nav-demo-btn">Book a Demo</button>
            <button className="nav-started-btn">Get Started</button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="contact-container">
        {/* Left Section - Support Info */}
        <div className="contact-left">
          <div className="support-section">
            <h2 className="support-title">We've got the support you need.</h2>
            <p className="support-description">
              Revolte support is available via documentation and email, helping teams find guidance or get help quickly.
            </p>
          </div>

          <div className="support-info">
            <div className="support-info-title">Facing Issues or Errors?</div>
            <p className="support-info-description">
              Email us at <strong>support@revolte.ai</strong> with a brief description of the issue (include your project name if available).
            </p>
          </div>

          {/* Social Icons Section */}
          <div className="social-section">
            <div className="social-content">
              <h3 className="social-title">Connect with us</h3>
              <p className="social-description">Join our community</p>
              <div className="social-icons">
                <a href="#github" className="social-icon" aria-label="GitHub">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                  </svg>
                </a>
                <a href="#reddit" className="social-icon" aria-label="Reddit">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="1"></circle>
                    <path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5 5 10 10 0 0 0 0-10z"></path>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right Section - Contact Form */}
        <div className="contact-right">
          <div className="form-wrapper">
            <h1 className="form-title">How can we help?</h1>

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
                <label htmlFor="message" className="input-label">How can we help?</label>
                <textarea
                  id="message"
                  className={`message-field ${errors.message ? 'message-field--error' : ''}`}
                  placeholder="Tell us more about your needs."
                  rows={5}
                  {...register('message')}
                />
                {errors.message && <span className="input-error">{errors.message.message}</span>}
              </div>

              {/* Confirmation Checkbox */}
              <div className="confirmation-group">
                <input
                  type="checkbox"
                  id="privacy"
                  className="confirmation-checkbox"
                  {...register('privacyConfirmed')}
                />
                <label htmlFor="privacy" className="confirmation-label">
                  By submitting this, I confirm that I have read and understood the <a href="https://revolte.ai/privacy" target="_blank" rel="noopener noreferrer">Privacy Policy</a>
                </label>
              </div>
              {errors.privacyConfirmed && <span className="input-error">{errors.privacyConfirmed.message}</span>}

              {/* Submit Button and reCAPTCHA */}
              <div className="form-footer">
                <button
                  type="submit"
                  className="submit-btn"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Submitting...' : 'Submit'}
                </button>
                <div className="recaptcha-badge">
                  <span className="recaptcha-text">Protected by reCAPTCHA</span>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
