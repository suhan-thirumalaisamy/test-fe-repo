import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { InputField } from '../design-system'
import { contactSchema, type ContactFormData } from './schemas'
import Navbar from './navbar'
import SupportSection from './support-section'
import CommunitySection from './community-section'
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
      <Navbar />
      
      <div className="contact-content">
        <div className="contact-main">
          <div className="contact-form-section">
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
                  label="Last Name "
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

              <div className="form-field">
                <label htmlFor="helpMessage" className="input-label">
                  How can we help?
                </label>
                <textarea
                  id="helpMessage"
                  className={`help-textarea ${errors.helpMessage ? 'input-field--error' : ''}`}
                  placeholder="Tell us more about your needs."
                  rows={5}
                  {...register('helpMessage')}
                />
                {errors.helpMessage && (
                  <span className="input-error">{errors.helpMessage.message}</span>
                )}
              </div>

              <div className="form-footer">
                <div className="confirmation-group">
                  <input
                    type="checkbox"
                    id="confirmation"
                    className="confirmation-checkbox"
                    {...register('confirmation')}
                  />
                  <label htmlFor="confirmation" className="confirmation-label">
                    By submitting this, I confirm that I have read and understood the Privacy Policy
                  </label>
                </div>

                <div className="recaptcha-notice">
                  <span className="recaptcha-text">Protected by reCAPTCHA</span>
                </div>

                <button
                  type="submit"
                  className="submit-button"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Submitting...' : 'Submit'}
                </button>
              </div>
            </form>
          </div>

          <div className="contact-sidebar">
            <SupportSection />
            <CommunitySection />
          </div>
        </div>
      </div>
    </div>
  )
}
