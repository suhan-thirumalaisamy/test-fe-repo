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
      <div className="contact-container">
        {/* Help Form Section */}
        <div className="help-form-section">
          <h1 className="form-title">How can we help?</h1>
          
          <form onSubmit={handleSubmit(onSubmit)} className="contact-form">
            {/* Name Fields */}
            <div className="form-row">
              <div className="form-col">
                <InputField
                  id="firstName"
                  label="First Name"
                  type="text"
                  placeholder="Enter your first name"
                  error={errors.firstName}
                  {...register('firstName')}
                />
              </div>
              <div className="form-col">
                <InputField
                  id="lastName"
                  label="Last Name"
                  type="text"
                  placeholder="Enter your last name"
                  error={errors.lastName}
                  {...register('lastName')}
                />
              </div>
            </div>

            {/* Email and Company Fields */}
            <div className="form-row">
              <div className="form-col">
                <InputField
                  id="email"
                  label="Email ID"
                  type="email"
                  placeholder="Enter your email"
                  error={errors.email}
                  {...register('email')}
                />
              </div>
              <div className="form-col">
                <InputField
                  id="company"
                  label="Company Name"
                  type="text"
                  placeholder="Enter your company name"
                  error={errors.company}
                  {...register('company')}
                />
              </div>
            </div>

            {/* Help Text Field */}
            <div className="form-group">
              <label htmlFor="helpText" className="input-label">
                How can we help?
              </label>
              <textarea
                id="helpText"
                className={`textarea-field ${errors.helpText ? 'textarea-field--error' : ''}`}
                placeholder="Tell us how we can help you"
                rows={6}
                {...register('helpText')}
              />
              {errors.helpText && (
                <span className="input-error">{errors.helpText.message}</span>
              )}
            </div>

            {/* Privacy Policy Checkbox */}
            <div className="privacy-policy-group">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  className="checkbox-input"
                  {...register('privacyPolicy')}
                />
                <span className="checkbox-text">
                  By submitting this, I confirm that I have read and understood the Privacy Policy
                </span>
              </label>
              {errors.privacyPolicy && (
                <span className="input-error">{errors.privacyPolicy.message}</span>
              )}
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

        {/* Questions Section */}
        <div className="questions-section">
          <h2 className="section-title">Still have questions?</h2>
          <p className="section-subtitle">Our team can help you!</p>
          <button className="contact-us-btn">Contact us</button>
        </div>

        {/* FAQ Section */}
        <div className="faq-section">
          <h2 className="faq-title">FAQ</h2>
          
          <div className="faq-container">
            {/* Pricing FAQ */}
            <div className="faq-item">
              <h3 className="faq-item-title">Pricing FAQ</h3>
              <p className="faq-item-content">
                Find answers to common questions about our pricing plans and billing.
              </p>
            </div>

            {/* Service FAQ */}
            <div className="faq-item">
              <h3 className="faq-item-title">Service FAQ</h3>
              <details className="faq-details">
                <summary className="faq-summary">Pro Overage</summary>
                <p className="faq-detail-content">
                  Learn about how overages work on our Pro plan.
                </p>
              </details>
              <details className="faq-details">
                <summary className="faq-summary">Free Upgrade</summary>
                <p className="faq-detail-content">
                  Information about free upgrade opportunities.
                </p>
              </details>
              <details className="faq-details">
                <summary className="faq-summary">Annual Discount</summary>
                <p className="faq-detail-content">
                  Save more with our annual billing discount.
                </p>
              </details>
            </div>
          </div>
        </div>

        {/* Support Section */}
        <div className="support-section">
          <h3 className="support-title">Facing Issues?</h3>
          <p className="support-message">
            If you're facing any issues, please reach out to us at support@revolte.ai
          </p>
        </div>

        {/* Community Section */}
        <div className="community-section">
          <h3 className="community-title">Join Our Community</h3>
          <p className="community-message">
            Connect with other users and get help from our community members on GitHub and Reddit.
          </p>
          <div className="community-links">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="community-link">
              GitHub
            </a>
            <a href="https://reddit.com" target="_blank" rel="noopener noreferrer" className="community-link">
              Reddit
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
