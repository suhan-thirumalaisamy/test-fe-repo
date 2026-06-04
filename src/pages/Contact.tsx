import { Navbar } from '../components/Navbar'
import { ContactForm } from '../components/ContactForm'
import { SupportInfo } from '../components/SupportInfo'
import { CommunitySection } from '../components/CommunitySection'
import './Contact.css'

export function Contact() {
  return (
    <div className="contact-page">
      <Navbar />
      
      <main className="contact-main">
        <div className="contact-content">
          <div className="contact-left">
            <SupportInfo />
            <CommunitySection />
          </div>
          
          <div className="contact-right">
            <ContactForm />
          </div>
        </div>
      </main>
    </div>
  )
}
