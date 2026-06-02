import '../styles/tokens.css'
import { ContactInfo } from '../components/contact/ContactInfo'
import { ContactForm } from '../components/contact/ContactForm'
import './Contact.css'

export default function Contact() {
  return (
    <div className="contact-page">
      <div className="contact-container">
        <ContactInfo />
        <ContactForm />
      </div>
    </div>
  )
}
