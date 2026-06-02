import Navbar from '../components/Navbar'
import SupportInfo from '../components/contact/SupportInfo'
import CommunityCard from '../components/contact/CommunityCard'
import ContactForm from '../components/contact/ContactForm'
import './contact.css'

export default function Contact() {
  return (
    <div className="contact-page">
      <Navbar />
      <div className="contact-container">
        <div className="contact-left">
          <SupportInfo />
          <CommunityCard />
        </div>
        <div className="contact-right">
          <ContactForm />
        </div>
      </div>
    </div>
  )
}
