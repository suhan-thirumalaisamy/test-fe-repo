import Navbar from '../components/Navbar'
import SupportInfo from '../components/contact/SupportInfo'
import ContactForm from '../components/contact/ContactForm'
import Footer from '../components/Footer'
import './Contact.css'

export default function Contact() {
  return (
    <div className="contact-page">
      <Navbar />

      <main className="contact-main">
        <SupportInfo />

        <div className="contact-form-section">
          <ContactForm />
        </div>
      </main>

      <Footer />
    </div>
  )
}
