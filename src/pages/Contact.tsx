import { Navbar } from '../components/Navbar'
import { Footer } from '../components/Footer'
import { SupportInfo } from '../components/SupportInfo'
import { ContactForm } from '../components/ContactForm'
import './contact.css'

export function Contact() {
  return (
    <div className="contact-page">
      <Navbar />

      <main className="contact-main">
        <div className="contact-content">
          <SupportInfo />
          <ContactForm />
        </div>
      </main>

      <Footer />
    </div>
  )
}
