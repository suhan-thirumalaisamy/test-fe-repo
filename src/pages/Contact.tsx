import NavBar from '../components/NavBar'
import SupportInfo from '../components/SupportInfo'
import ContactForm from '../components/ContactForm'
import Footer from '../components/Footer'
import './contact.css'

export default function Contact() {
  return (
    <div className="contact-page">
      <NavBar />
      <main className="contact-main">
        <SupportInfo />
        <ContactForm />
      </main>
      <Footer />
    </div>
  )
}
