import { NavBar } from '../components/NavBar'
import { ContactForm } from '../components/ContactForm'
import { SupportInfo } from '../components/SupportInfo'
import { CommunitySection } from '../components/CommunitySection'
import './contact.css'

export default function Contact() {
  return (
    <div className="contact-page">
      <NavBar />

      <main className="contact-main">
        <div className="contact-container">
          <div className="contact-layout">
            <div className="contact-left">
              <SupportInfo />
              <CommunitySection />
            </div>

            <div className="contact-right">
              <ContactForm />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
