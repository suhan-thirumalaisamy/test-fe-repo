import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { InputField } from '../design-system/InputField'
import { Textarea } from '../ui/Textarea'
import { Checkbox } from '../ui/Checkbox'
import { Button } from '../ui/Button'
import './contact-form.css'

const contactSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Invalid email address'),
  company: z.string().min(1, 'Company name is required'),
  message: z.string().min(1, 'Please tell us how we can help'),
  privacy: z.boolean().refine((val) => val === true, {
    message: 'You must accept the privacy policy',
  }),
})

type ContactFormData = z.infer<typeof contactSchema>

export function ContactForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = (data: ContactFormData) => {
    console.log('Form submitted:', data)
    // TODO: Implement actual form submission
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="contact-form">
      <h2 className="contact-form__title">How can we help?</h2>

      <div className="contact-form__fields">
        <div className="contact-form__row">
          <InputField
            id="firstName"
            label="First Name"
            placeholder="Enter your first name"
            {...register('firstName')}
            error={errors.firstName}
          />
          <InputField
            id="lastName"
            label="Last Name"
            placeholder="Enter your last name"
            {...register('lastName')}
            error={errors.lastName}
          />
        </div>

        <div className="contact-form__row">
          <InputField
            id="email"
            label="Email ID"
            type="email"
            placeholder="your@email.com"
            {...register('email')}
            error={errors.email}
          />
          <InputField
            id="company"
            label="Company Name"
            placeholder="Your company"
            {...register('company')}
            error={errors.company}
          />
        </div>

        <Textarea
          id="message"
          label="How can we help?"
          placeholder="Tell us about your needs..."
          {...register('message')}
          error={errors.message}
        />
      </div>

      <div className="contact-form__confirmation">
        <Checkbox
          id="privacy"
          {...register('privacy')}
          label={
            <>
              By submitting this, I confirm that I have read and understood the{' '}
              <a href="https://revolte.ai/privacy" target="_blank" rel="noopener noreferrer">
                Privacy Policy
              </a>
            </>
          }
        />
        {errors.privacy && (
          <span className="contact-form__error">{errors.privacy.message}</span>
        )}
      </div>

      <div className="contact-form__submit">
        <Button type="submit" variant="primary" size="md">
          Submit
        </Button>
      </div>

      <div className="contact-form__recaptcha">
        <span>Protected by reCAPTCHA</span>
      </div>
    </form>
  )
}
