import { motion } from 'framer-motion'
import { Sparkles, Send, ArrowUpRight, Mail, MapPin, Globe } from 'lucide-react'
import { CONTACT_URL, CONTACT_EMAIL } from '../contactConfig'

// Homepage contact section. The actual separate contact FORM is on its own page:
// /contact (production: https://contact.0xabhi13.bond/).
// mirrors original `Fs`
export default function Contact({ profile }) {
  if (!profile) return null
  const { email, location } = profile
  const mail = email || CONTACT_EMAIL

  return (
    <section className="section contact-section-white" id="contact">
      <div className="container contact-container">
        <motion.div className="contact-header" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, amount: 0.3 }} transition={{ duration: 0.7 }}>
          <div className="contact-tag-row"><span className="contact-section-tag"><span className="tag-pulse-dot" />// INITIATE COLLABORATION &amp; INQUIRIES</span></div>
          <h2 className="contact-main-heading">GET IN <span className="serif">TOUCH</span></h2>
          <p className="contact-subheading">Have a project in mind, an architectural challenge, or a full-time opportunity? Let's connect and build something extraordinary.</p>
        </motion.div>

        <div className="contact-main-grid">
          <motion.div className="contact-callout-card" initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: false, amount: 0.3 }} transition={{ duration: 0.6 }}>
            <div className="status-badge-pill"><span className="status-dot-live" /><span>AVAILABLE FOR NEW OPPORTUNITIES</span></div>
            <h3 className="callout-heading">Let's create something<br />that makes an impact.</h3>
            <p className="callout-desc">Whether you need scalable cloud web applications, robust API architectures, or intuitive user interfaces, I'm ready to turn complex ideas into seamless digital experiences.</p>
            <div className="contact-cta-wrapper">
              <a href={CONTACT_URL} className="contact-primary-cta"><Send size={15} /><span>Send Direct Message</span><ArrowUpRight size={16} className="cta-arrow" /></a>
            </div>
          </motion.div>

          <motion.div className="contact-details-grid" initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: false, amount: 0.3 }} transition={{ duration: 0.6, delay: 0.15 }}>
            <div className="contact-info-card">
              <div className="card-icon-box red-box"><Mail size={20} /></div>
              <div className="card-info-content"><span className="info-label">WRITE ME AN EMAIL</span><a href={`mailto:${mail}`} className="info-value-link">{mail}</a></div>
            </div>
            {location && (
              <div className="contact-info-card">
                <div className="card-icon-box green-box"><MapPin size={20} /></div>
                <div className="card-info-content"><span className="info-label">CURRENT LOCATION</span><span className="info-value-text">{location}</span></div>
              </div>
            )}
            <div className="contact-info-card">
              <div className="card-icon-box blue-box"><Globe size={20} /></div>
              <div className="card-info-content"><span className="info-label">SPECIALIZATION &amp; DOMAIN</span><span className="info-value-text">Full-Stack Engineering &amp; UI Architecture</span></div>
            </div>
            <div className="contact-guarantee-box"><Sparkles size={14} className="sparkle-gold" /><span>Guaranteed response within 12–24 business hours.</span></div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
