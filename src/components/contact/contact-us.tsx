import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { InputField } from '../design-system'
import { contactSchema, type ContactFormData } from './schemas'
import './contact-us.css'

export default function ContactUs() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = async (data: ContactFormData) => {
    try {
      console.log('Contact form submitted:', data)
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))
      console.log('Message sent successfully')
      reset()
    } catch (error) {
      console.error('Failed to send message:', error)
    }
  }

  return (
    <div className="contact-container">
      <div className="contact-box">
        <h1>Contact Us</h1>
        <p className="contact-subtitle">
          We'd love to hear from you. Send us a message!
        </p>
        <form onSubmit={handleSubmit(onSubmit)}>
          <InputField
            id="name"
            label="Full Name"
            type="text"
            placeholder="Enter your full name"
            error={errors.name}
            {...register('name')}
          />

          <InputField
            id="email"
            label="Email Address"
            type="email"
            placeholder="Enter your email address"
            error={errors.email}
            {...register('email')}
          />

          <InputField
            id="phone"
            label="Phone Number (Optional)"
            type="tel"
            placeholder="Enter your phone number"
            error={errors.phone}
            {...register('phone')}
          />

          <div className="form-group">
            <label htmlFor="message" className="input-label">
              Message
            </label>
            <textarea
              id="message"
              className={`message-field ${errors.message ? 'message-field--error' : ''}`}
              placeholder="Enter your message (minimum 10 characters)"
              rows={5}
              {...register('message')}
            />
            {errors.message && (
              <span className="input-error">{errors.message.message}</span>
            )}
          </div>

          <button
            type="submit"
            className="contact-btn"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Sending...' : 'Send Message'}
          </button>
        </form>
      </div>
    </div>
  )
}
