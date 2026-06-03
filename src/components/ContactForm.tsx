import { useState } from 'react'
import './contact-form.css'

interface FormData {
  firstName: string
  lastName: string
  email: string
  company: string
  message: string
  privacy: boolean
}

export function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    email: '',
    company: '',
    message: '',
    privacy: false,
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target
    if (type === 'checkbox') {
      setFormData((prev) => ({
        ...prev,
        [name]: (e.target as HTMLInputElement).checked,
      }))
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }))
    }
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    // Reset form
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      company: '',
      message: '',
      privacy: false,
    })
  }

  return (
    <div className="contact-form-container">
      <h2 className="form-title">How can we help?</h2>

      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-field">
            <label htmlFor="firstName" className="form-label">
              First Name
            </label>
            <div className="form-input-wrapper">
              <input
                type="text"
                id="firstName"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="Johnny"
                className="form-input"
              />
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="lastName" className="form-label">
              Last Name
            </label>
            <div className="form-input-wrapper">
              <input
                type="text"
                id="lastName"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Finch"
                className="form-input"
              />
            </div>
          </div>
        </div>

        <div className="form-row">
          <div className="form-field">
            <label htmlFor="email" className="form-label">
              Email ID
            </label>
            <div className="form-input-wrapper">
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Jhonny@revolte.com"
                className="form-input"
              />
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="company" className="form-label">
              Company Name
            </label>
            <div className="form-input-wrapper">
              <input
                type="text"
                id="company"
                name="company"
                value={formData.company}
                onChange={handleChange}
                placeholder="rootquotient"
                className="form-input"
              />
            </div>
          </div>
        </div>

        <div className="form-field full-width">
          <label htmlFor="message" className="form-label">
            How can we help?
          </label>
          <div className="form-input-wrapper textarea-wrapper">
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell us more about your needs."
              className="form-textarea"
              rows={5}
            />
          </div>
        </div>

        <div className="form-confirmation">
          <input
            type="checkbox"
            id="privacy"
            name="privacy"
            checked={formData.privacy}
            onChange={handleChange}
            className="form-checkbox"
          />
          <label htmlFor="privacy" className="confirmation-text">
            By submitting this, I confirm that I have read and understood the{' '}
            <a href="https://revolte.ai/privacy" className="privacy-link">
              Privacy Policy
            </a>
          </label>
        </div>

        <div className="form-submit-row">
          <button type="submit" className="form-submit-button">
            Submit
          </button>

          <div className="recaptcha-container">
            <div className="recaptcha-icon" />
            <span className="recaptcha-text">Protected by reCAPTCHA</span>
          </div>
        </div>
      </form>
    </div>
  )
}
