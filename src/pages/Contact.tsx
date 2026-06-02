import { ContactForm } from '../components/contact/ContactForm'
import { SupportInfo } from '../components/contact/SupportInfo'
import { CommunitySection } from '../components/contact/CommunitySection'
import '../styles/tokens.css'
import './contact.css'

export default function Contact() {
  return (
    <main className="contact-page">
      <div className="contact-page__container">
        <div className="contact-page__left">
          <SupportInfo />
          <CommunitySection />
        </div>

        <div className="contact-page__right">
          <ContactForm />
        </div>
      </div>
    </main>
  )
}