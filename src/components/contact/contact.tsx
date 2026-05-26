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
    <div className="contact-container">
      <div className="contact-box">
        <h1>Help Form</h1>
        <form onSubmit={handleSubmit(onSubmit)}>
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

          <div className="form-group">
            <label htmlFor="helpText" className="input-label">
              How can we help?
            </label>
            <textarea
              id="helpText"
              placeholder="Tell us how we can help you"
              className={`help-text-input ${errors.helpText ? 'help-text-input--error' : ''}`}
              {...register('helpText')}
            />
            {errors.helpText && (
              <span className="input-error">{errors.helpText.message}</span>
            )}
          </div>

          <div className="privacy-policy-group">
            <input
              id="privacyPolicy"
              type="checkbox"
              className="privacy-checkbox"
              {...register('privacyPolicy')}
            />
            <label htmlFor="privacyPolicy" className="privacy-label">
              I agree to the privacy policy
            </label>
            {errors.privacyPolicy && (
              <span className="input-error">{errors.privacyPolicy.message}</span>
            )}
          </div>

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
  )
}
