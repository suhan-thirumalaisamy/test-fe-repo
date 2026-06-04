import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { InputField } from './design-system'
import './ContactForm.css'

const contactFormSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Please enter a valid email'),
  company: z.string().min(1, 'Company name is required'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
  confirmation: z.boolean().refine(val => val === true, {
    message: 'You must agree to the privacy policy'
  })
})

type ContactFormData = z.infer<typeof contactFormSchema>

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      company: '',
      message: '',
      confirmation: false
    }
  })

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true)
    try {
      // Simulate form submission
      await new Promise(resolve => setTimeout(resolve, 1000))
      console.log('Form submitted:', data)
      setSubmitSuccess(true)
      reset()
      setTimeout(() => setSubmitSuccess(false), 3000)
    } catch (error) {
      console.error('Form submission error:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="contact-form-container">
      <h2 className="contact-form-title">How can we help?</h2>
      
      {submitSuccess && (
        <div className="contact-form-success">
          Thank you! We'll get back to you soon.
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="contact-form">
        <div className="contact-form-row">
          <InputField
            label="First Name"
            id="firstName"
            type="text"
            placeholder="Johnny"
            {...register('firstName')}
            error={errors.firstName}
          />
          <InputField
            label="Last Name"
            id="lastName"
            type="text"
            placeholder="Finch"
            {...register('lastName')}
            error={errors.lastName}
          />
        </div>

        <div className="contact-form-row">
          <InputField
            label="Email ID"
            id="email"
            type="email"
            placeholder="johnny@revolte.com"
            {...register('email')}
            error={errors.email}
          />
          <InputField
            label="Company Name"
            id="company"
            type="text"
            placeholder="rootquotient"
            {...register('company')}
            error={errors.company}
          />
        </div>

        <div className="contact-form-full">
          <InputField
            label="How can we help?"
            id="message"
            as="textarea"
            placeholder="Tell us more about your needs."
            {...register('message')}
            error={errors.message}
          />
        </div>

        <div className="contact-form-confirmation">
          <input
            type="checkbox"
            id="confirmation"
            {...register('confirmation')}
            className="contact-form-checkbox"
          />
          <label htmlFor="confirmation" className="contact-form-confirmation-text">
            By submitting this, I confirm that I have read and understood the Privacy Policy
          </label>
          {errors.confirmation && (
            <span className="contact-form-error">{errors.confirmation.message}</span>
          )}
        </div>

        <div className="contact-form-footer">
          <button
            type="submit"
            disabled={isSubmitting}
            className="contact-form-submit"
          >
            {isSubmitting ? 'Submitting...' : 'Submit'}
          </button>
          
          <div className="contact-form-recaptcha">
            <div className="contact-form-recaptcha-icon"></div>
            <span className="contact-form-recaptcha-text">Protected by reCAPTCHA</span>
          </div>
        </div>
      </form>
    </div>
  )
}
