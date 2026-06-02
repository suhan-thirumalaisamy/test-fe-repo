import Navbar from '../components/navbar/Navbar'
import ContactForm from '../components/contact/ContactForm'
import SupportInfo from '../components/contact/SupportInfo'
import './contact.css'
import '../styles/tokens.css'

export default function Contact() {
  return (
    <div className="contact-page">
      <div className="contact-navbar">
        <Navbar />
      </div>

      <div className="contact-content">
        <div className="contact-form-section">
          <ContactForm />
        </div>

        <div className="contact-support-section">
          <SupportInfo />
        </div>
      </div>
    </div>
  )
}
