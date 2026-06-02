import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { InputField } from '../design-system'
import { Button, Checkbox, TextArea } from '../ui'
import { contactFormSchema, type ContactFormData } from './schemas'
import './ContactForm.css'

export function ContactForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
  })

  const onSubmit = (data: ContactFormData) => {
    console.log('Form submitted:', data)
    reset()
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="contact-form">
      <h2 className="contact-form__title">How can we help?</h2>

      <div className="contact-form__fields-container">
        <div className="contact-form__name-fields">
          <InputField
            label="First Name"
            id="firstName"
            placeholder="Johnny"
            {...register('firstName')}
            error={errors.firstName}
          />
          <InputField
            label="Last Name"
            id="lastName"
            placeholder="Finch"
            {...register('lastName')}
            error={errors.lastName}
          />
        </div>

        <div className="contact-form__contact-fields">
          <InputField
            label="Email ID"
            id="email"
            type="email"
            placeholder="Jhonny@revolte.com"
            {...register('email')}
            error={errors.email}
          />
          <InputField
            label="Company Name"
            id="company"
            placeholder="rootquotient"
            {...register('company')}
            error={errors.company}
          />
        </div>

        <TextArea
          label="How can we help?"
          id="message"
          placeholder="Tell us more about your needs."
          {...register('message')}
          error={errors.message?.message}
        />
      </div>

      <div className="contact-form__confirmation">
        <Checkbox
          id="privacyPolicy"
          {...register('privacyPolicy')}
        />
        <label htmlFor="privacyPolicy" className="contact-form__confirmation-text">
          By submitting this, I confirm that I have read and understood the{' '}
          <a href="https://revolte.ai/privacy" target="_blank" rel="noopener noreferrer">
            Privacy Policy
          </a>
        </label>
      </div>
      {errors.privacyPolicy && (
        <span className="contact-form__error">{errors.privacyPolicy.message}</span>
      )}

      <div className="contact-form__submit-container">
        <Button type="submit" variant="primary" size="md">
          Submit
        </Button>

        <div className="contact-form__recaptcha">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <rect width="16" height="16" fill="currentColor" />
          </svg>
          <span>Protected by reCAPTCHA</span>
        </div>
      </div>
    </form>
  )
}