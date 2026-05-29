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
      <nav className="contact-navbar">
        <div className="navbar-logo">Revolte</div>
        <div className="navbar-menu">
          <a href="#product" className="navbar-link">Product</a>
          <a href="#use-cases" className="navbar-link">Use Cases</a>
          <a href="#pricing" className="navbar-link">Pricing</a>
          <a href="#security" className="navbar-link">Security</a>
          <a href="#contact" className="navbar-link">Contact</a>
          <a href="#book-demo" className="navbar-link">Book a Demo</a>
        </div>
        <button className="navbar-button">Get Started</button>
      </nav>

      {/* Main Content */}
      <div className="contact-content">
        {/* Left Section - Support Info */}
        <div className="contact-left">
          {/* Main Title */}
          <div className="contact-title-section">
            <h1 className="contact-main-title">How can we help?</h1>
          </div>

          {/* Support Info */}
          <div className="support-info">
            <h2 className="support-title">We've got the support you need.</h2>
            <p className="support-description">
              Revolte support is available via documentation and email, helping teams find guidance or get help quickly.
            </p>
          </div>

          {/* Issues Section */}
          <div className="issues-section">
            <h3 className="issues-title">Facing Issues or Errors?</h3>
            <p className="issues-description">
              Email us at <strong>support@revolte.ai</strong> with a brief description of the issue (include your project name if available).
            </p>
          </div>

          {/* Community Section */}
          <div className="community-section">
            <h2 className="community-title">Join our Community</h2>
            <p className="community-description">
              Join Revolte to connect with developers and get updates.
            </p>
            <div className="social-links">
              <a href="#linkedin" className="social-link">LinkedIn</a>
              <a href="#instagram" className="social-link">Instagram</a>
              <a href="#github" className="social-link">GitHub</a>
              <a href="#reddit" className="social-link">Reddit</a>
            </div>
          </div>
        </div>

        {/* Right Section - Form */}
        <div className="contact-form-container">
          <form onSubmit={handleSubmit(onSubmit)} className="contact-form">
            {/* Name Fields */}
            <div className="form-row">
              <div className="form-field">
                <label htmlFor="firstName" className="form-label">First Name</label>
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
                <label htmlFor="lastName" className="form-label">Last Name</label>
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

            {/* Email and Company Fields */}
            <div className="form-row">
              <div className="form-field">
                <label htmlFor="email" className="form-label">Email ID</label>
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
                <label htmlFor="company" className="form-label">Company Name</label>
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

            {/* Help Textarea */}
            <div className="form-field form-field--full">
              <label htmlFor="help" className="form-label">How can we help?</label>
              <div className="form-input-container form-input-container--textarea">
                <textarea
                  id="help"
                  placeholder="Tell us more about your needs."
                  className={`form-input form-textarea ${errors.help ? 'form-input--error' : ''}`}
                  {...register('help')}
                />
              </div>
              {errors.help && (
                <span className="form-error">{errors.help.message}</span>
              )}
            </div>

            {/* Checkbox and Confirmation */}
            <div className="form-confirmation">
              <input
                id="confirmation"
                type="checkbox"
                className="form-checkbox"
                {...register('confirmation')}
              />
              <label htmlFor="confirmation" className="confirmation-text">
                By submitting this, I confirm that I have read and understood the{' '}
                <a href="https://revolte.ai/privacy" className="privacy-link">Privacy Policy</a>
              </label>
            </div>
            {errors.confirmation && (
              <span className="form-error">{errors.confirmation.message}</span>
            )}

            {/* Submit Button */}
            <div className="form-submit">
              <button
                type="submit"
                className="submit-button"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Submitting...' : 'Submit'}
              </button>
              <div className="recaptcha-notice">
                <span className="recaptcha-text">Protected by reCAPTCHA</span>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}