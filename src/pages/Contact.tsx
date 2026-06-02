import { ContactForm } from '../components/contact/ContactForm'
import { SupportInfo } from '../components/contact/SupportInfo'
import { SocialLinks } from '../components/contact/SocialLinks'
import './Contact.css'

export default function Contact() {
  return (
    <main className="contact-page">
      <div className="contact-page__container">
        <div className="contact-page__form-section">
          <ContactForm />
        </div>

        <aside className="contact-page__sidebar">
          <SupportInfo />
          <SocialLinks />
        </aside>
      </div>
    </main>
  )
}