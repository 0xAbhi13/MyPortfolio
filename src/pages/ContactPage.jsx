import { Link } from 'react-router'
import { ArrowLeft, ArrowRight, Mail, MapPin, Send, LayoutDashboard, Github, Linkedin } from 'lucide-react'
import { useProfile, useProjects } from '../hooks.js'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import ContactForm from '../components/ContactForm.jsx'
import { HOMEPAGE_URL, CONTACT_URL, CONTACT_EMAIL } from '../contactConfig'

// Separate contact page (production: https://contact.0xabhi13.bond/ ; local: /contact).
// Back-links to homepage (production: https://0xabhi13.bond/ ; local: /).
export default function ContactPage() {
  const { profile } = useProfile()
  const { projects } = useProjects()

  const name = profile?.name || 'Abhishek Jadhav'
  const email = profile?.email || CONTACT_EMAIL
  const location = profile?.location || 'Baramati, Maharashtra, India'
  const social = profile?.socialLinks || {}

  return (
    <div className="ref-project-details-page contact-page">
      <Navbar profile={profile} projects={projects} />

      {/* header with back-to-portfolio + canonical links */}
      <header className="contact-page-header">
        <div className="container">
          <Link to="/" className="ref-back-link"><ArrowLeft size={16} /> Back to portfolio</Link>
          <a href={HOMEPAGE_URL} className="contact-homepage-link" aria-label="Back to portfolio"><ArrowLeft size={16} /> {HOMEPAGE_URL}</a>
        </div>
      </header>

      <main className="container ref-main-container" style={{ padding: '24px 24px 80px' }}>
        <section className="contact-header">
          <div className="contact-tag-row"><span className="contact-section-tag"><span className="tag-pulse-dot" />// INITIATE COLLABORATION &amp; INQUIRIES</span></div>
          <h1 className="contact-main-heading">Let's build something <span className="serif">together</span></h1>
          <p className="contact-subheading">
            Open to internships, junior roles &amp; collaboration. Fill in the form and I'll get back to you — usually within 24 hours.
            Prefer email? <a href={`mailto:${email}`}>{email}</a>.
          </p>
          <p className="contact-canonical">Contact page: <a href={CONTACT_URL}>{CONTACT_URL}</a> · Homepage: <a href={HOMEPAGE_URL}>{HOMEPAGE_URL}</a></p>
        </section>

        <div className="contact-main-grid contact-page-grid">
          {/* separate contact form */}
          <section className="contact-callout-card" aria-labelledby="formTitle">
            <div className="status-badge-pill"><span className="status-dot-live" /><span>AVAILABLE FOR NEW OPPORTUNITIES</span></div>
            <h2 id="formTitle" className="callout-heading"><Send size={18} /> Send a message</h2>
            <ContactForm />
          </section>

          <aside className="contact-details-grid" aria-label="Contact details">
            <div className="contact-info-card"><div className="card-icon-box red-box"><Mail size={20} /></div><div className="card-info-content"><span className="info-label">WRITE ME AN EMAIL</span><a href={`mailto:${email}`} className="info-value-link">{email}</a></div></div>
            <div className="contact-info-card"><div className="card-icon-box green-box"><MapPin size={20} /></div><div className="card-info-content"><span className="info-label">CURRENT LOCATION</span><span className="info-value-text">{location}</span></div></div>
            {social.github && <div className="contact-info-card"><div className="card-icon-box blue-box"><Github size={20} /></div><div className="card-info-content"><span className="info-label">GITHUB</span><a href={social.github} target="_blank" rel="noopener noreferrer" className="info-value-link">{social.github}</a></div></div>}
            {social.linkedin && <div className="contact-info-card"><div className="card-icon-box blue-box"><Linkedin size={20} /></div><div className="card-info-content"><span className="info-label">LINKEDIN</span><a href={social.linkedin} target="_blank" rel="noopener noreferrer" className="info-value-link">{social.linkedin}</a></div></div>}
          </aside>
        </div>

        {/* back to homepage */}
        <Link to="/" className="contact-back-card">
          <span className="card-icon-box"><LayoutDashboard size={20} /></span>
          <span className="card-info-content"><span className="info-label">Back to my portfolio</span><span className="info-value-text">{name} · Explore projects, skills, certs &amp; more</span></span>
          <ArrowRight size={18} />
        </Link>
      </main>

      <Footer profile={profile} />
    </div>
  )
}
