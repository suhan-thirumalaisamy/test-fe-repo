import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import Navbar from '../components/contact/Navbar'
import FormField from '../components/contact/FormField'
import CheckboxField from '../components/contact/CheckboxField'
import SubmitButton from '../components/contact/SubmitButton'
import SupportInfo from '../components/contact/SupportInfo'
import CommunitySection from '../components/contact/CommunitySection'
import { contactSchema, type ContactFormData } from '../components/contact/schemas'
import '../components/contact/contact.css'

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
      console.log('Contact form submitted successfully')
    } catch (error) {
      console.error('Contact form submission failed:', error)
    }
  }

  return (
    <div className="contact-page">
      <Navbar />
      
      <div className="contact-content">
        <div className="contact-form-section">
          <div className="contact-form-container">
            <h2 className="contact-form-title">How can we help?</h2>
            
            <form onSubmit={handleSubmit(onSubmit)} className="contact-form">
              <div className="form-row">
                <FormField
                  id="firstName"
                  label="First Name"
                  type="text"
                  placeholder="Johnny"
                  error={errors.firstName}
                  {...register('firstName')}
                />
                <FormField
                  id="lastName"
                  label="Last Name "
                  type="text"
                  placeholder="Finch"
                  error={errors.lastName}
                  {...register('lastName')}
                />
              </div>

              <div className="form-row">
                <FormField
                  id="email"
                  label="Email ID"
                  type="email"
                  placeholder="Jhonny@revolte.com"
                  error={errors.email}
                  {...register('email')}
                />
                <FormField
                  id="company"
                  label="Company Name"
                  type="text"
                  placeholder="rootquotient"
                  error={errors.company}
                  {...register('company')}
                />
              </div>

              <FormField
                id="help"
                label="How can we help?"
                placeholder="Tell us more about your needs."
                error={errors.help}
                {...register('help')}
                as="textarea"
              />

              <CheckboxField
                id="confirmation"
                label="By submitting this, I confirm that I have read and understood the Privacy Policy"
                error={errors.confirmation}
                {...register('confirmation')}
              />

              <div className="recaptcha-container">
                <div className="recaptcha-icon"></div>
                <span className="recaptcha-text">Protected by reCAPTCHA</span>
              </div>

              <SubmitButton isSubmitting={isSubmitting} />
            </form>
          </div>
        </div>

        <div className="contact-info-section">
          <SupportInfo />
          <CommunitySection />
        </div>
      </div>
    </div>
  )
}
