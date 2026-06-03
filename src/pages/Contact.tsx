import { NavBar } from '../components/NavBar'
import { ContactForm } from '../components/ContactForm'
import { SupportSection } from '../components/SupportSection'
import { CommunitySection } from '../components/CommunitySection'
import './contact.css'

export default function Contact() {
  return (
    <div className="contact-page">
      <NavBar />
      
      <main className="contact-main">
        <section className="contact-hero">
          <div className="contact-hero-content">
            <h1 className="contact-hero-title">Get in Touch</h1>
            <p className="contact-hero-subtitle">
              Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
            </p>
          </div>
        </section>

        <section className="contact-form-section">
          <ContactForm />
        </section>

        <SupportSection />
        <CommunitySection />
      </main>
    </div>
  )
}
