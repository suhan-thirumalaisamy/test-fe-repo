import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { InputField, TextArea } from '../design-system'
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
      {/* Support Info Section */}
      <section className="support-info-section">
        <div className="support-info-container">
          <h2 className="support-title">We've got the support you need.</h2>
          <p className="support-description">
            Revolte support is available via documentation and email, helping teams find guidance or get help quickly.
          </p>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="contact-form-section">
        <div className="contact-form-container">
          <h1 className="form-title">How can we help?</h1>

          <form onSubmit={handleSubmit(onSubmit)} className="contact-form">
            {/* Name Fields */}
            <div className="form-row">
              <InputField
                id="firstName"
                label="First Name"
                type="text"
                placeholder="Enter your first name"
                error={errors.firstName}
                {...register('firstName')}
              />
              <InputField
                id="lastName"
                label="Last Name"
                type="text"
                placeholder="Enter your last name"
                error={errors.lastName}
                {...register('lastName')}
              />
            </div>

            {/* Contact Fields */}
            <div className="form-row">
              <InputField
                id="email"
                label="Email"
                type="email"
                placeholder="Enter your email"
                error={errors.email}
                {...register('email')}
              />
              <InputField
                id="company"
                label="Company"
                type="text"
                placeholder="Enter your company"
                error={errors.company}
                {...register('company')}
              />
            </div>

            {/* Message Field */}
            <TextArea
              id="message"
              label="How can we help?"
              placeholder="Tell us how we can help you..."
              error={errors.message}
              {...register('message')}
            />

            {/* Privacy Confirmation */}
            <div className="confirmation-container">
              <input
                id="privacyConfirmed"
                type="checkbox"
                className="confirmation-checkbox"
                {...register('privacyConfirmed')}
              />
              <label htmlFor="privacyConfirmed" className="confirmation-label">
                By submitting this, I confirm that I have read and understood the Privacy Policy
              </label>
            </div>
            {errors.privacyConfirmed && (
              <span className="confirmation-error">{errors.privacyConfirmed.message}</span>
            )}

            {/* reCAPTCHA Section */}
            <div className="recaptcha-container">
              <div className="recaptcha-icon"></div>
              <span className="recaptcha-text">This site is protected by reCAPTCHA and the Google Privacy Policy and Terms of Service apply.</span>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="submit-button"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Submitting...' : 'Submit'}
            </button>
          </form>
        </div>
      </section>

      {/* Issues Section */}
      <section className="issues-section">
        <div className="issues-container">
          <h2 className="issues-title">Facing Issues or Errors?</h2>
          <p className="issues-description">
            Email us at support@revolte.ai with a brief description of the issue (include your project name if available).
          </p>
        </div>
      </section>

      {/* Community Section */}
      <section className="community-section">
        <div className="community-container">
          <h2 className="community-title">Join our Community</h2>
          <p className="community-description">
            Join Revolte to connect with developers and get updates.
          </p>
          <div className="social-icons">
            <a href="#" className="social-icon" aria-label="GitHub">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
            </a>
            <a href="#" className="social-icon" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.475-2.236-1.986-2.236-1.081 0-1.722.722-2.004 1.418-.103.249-.129.597-.129.946v5.441h-3.554s.05-8.736 0-9.646h3.554v1.348c.429-.645 1.196-1.562 2.905-1.562 2.121 0 3.71 1.328 3.71 4.182v5.678zM5.337 8.855c-1.144 0-1.915-.762-1.915-1.715 0-.955.77-1.715 1.958-1.715 1.187 0 1.927.76 1.927 1.715 0 .953-.74 1.715-1.97 1.715zm1.946 11.597H3.392V9.806h3.891v10.646zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"/>
              </svg>
            </a>
            <a href="#" className="social-icon" aria-label="Twitter">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.953 4.57a10 10 0 002.856-3.915 9.964 9.964 0 01-2.824.856 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
              </svg>
            </a>
            <a href="#" className="social-icon" aria-label="Instagram">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0m5.521 17.500c-.882.552-2.131.994-3.503 1.239-1.627.263-4.271.263-5.891 0-1.372-.245-2.620-.687-3.502-1.239-.857-.54-1.456-1.289-1.456-2.326v-5.731c0-1.052.599-1.786 1.456-2.326.882-.552 2.131-.994 3.503-1.239 1.627-.263 4.271-.263 5.891 0 1.372.245 2.620.687 3.502 1.239.857.54 1.456 1.274 1.456 2.326v5.731c0 1.037-.599 1.786-1.456 2.326"/>
              </svg>
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
