import { useState } from 'react'
import './contact-form.css'

export function ContactForm() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    company: '',
    message: '',
    agreeToPolicy: false,
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target
    const checked = type === 'checkbox' ? (e.target as HTMLInputElement).checked : undefined

    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log('Form submitted:', formData)
    setSubmitted(true)
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        company: '',
        message: '',
        agreeToPolicy: false,
      })
      setSubmitted(false)
    }, 3000)
  }

  return (
    <div className="contact-form-container">
      <h2 className="contact-form-title">How can we help?</h2>
      
      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="firstName" className="form-label">First Name</label>
            <input
              id="firstName"
              type="text"
              name="firstName"
              placeholder="Johnny"
              value={formData.firstName}
              onChange={handleChange}
              className="form-input"
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="lastName" className="form-label">Last Name</label>
            <input
              id="lastName"
              type="text"
              name="lastName"
              placeholder="Finch"
              value={formData.lastName}
              onChange={handleChange}
              className="form-input"
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="email" className="form-label">Email ID</label>
            <input
              id="email"
              type="email"
              name="email"
              placeholder="johnny@revolte.com"
              value={formData.email}
              onChange={handleChange}
              className="form-input"
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="company" className="form-label">Company Name</label>
            <input
              id="company"
              type="text"
              name="company"
              placeholder="rootquotient"
              value={formData.company}
              onChange={handleChange}
              className="form-input"
            />
          </div>
        </div>

        <div className="form-group full-width">
          <label htmlFor="message" className="form-label">How can we help?</label>
          <textarea
            id="message"
            name="message"
            placeholder="Tell us more about your needs."
            value={formData.message}
            onChange={handleChange}
            className="form-textarea"
            rows={6}
            required
          />
        </div>

        <div className="form-checkbox-group">
          <input
            id="policy"
            type="checkbox"
            name="agreeToPolicy"
            checked={formData.agreeToPolicy}
            onChange={handleChange}
            className="form-checkbox"
            required
          />
          <label htmlFor="policy" className="form-checkbox-label">
            By submitting this, I confirm that I have read and understood the Privacy Policy
          </label>
        </div>

        <div className="form-recaptcha">
          <div className="recaptcha-icon">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" stroke="currentColor" strokeWidth="2"/>
            </svg>
          </div>
          <span className="recaptcha-text">Protected by reCAPTCHA</span>
        </div>

        <button type="submit" className="form-submit-button" disabled={submitted}>
          {submitted ? 'Submitted!' : 'Submit'}
        </button>
      </form>
    </div>
  )
}