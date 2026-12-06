import { Mail, MapPin, Github, Linkedin, Instagram, Youtube, Twitter, ArrowUp, Sparkles } from 'lucide-react'

// mirrors original `eh`
export default function Footer({ profile }) {
  const name = profile?.name || 'Portfolio'
  const headline = profile?.headline || profile?.role || ''
  const social = profile?.socialLinks || {}
  const email = profile?.email || ''
  const location = profile?.location || ''
  const year = new Date().getFullYear()

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="footer-light-section">
      <div className="container footer-container">
        <div className="footer-top-grid">
          <div className="footer-brand-col">
            <div className="footer-brand-header">
              <span className="footer-brand-logo">{name}</span>
              <span className="footer-brand-dot">•</span>
            </div>
            <p className="footer-brand-headline">{headline}</p>
            <p className="footer-brand-desc">Crafting scalable web applications, modern cloud solutions, and intuitive user experiences with precision &amp; performance.</p>
            <div className="footer-contact-pills">
              <a href={`mailto:${email}`} className="footer-contact-pill"><Mail size={13} className="pill-icon red-icon" /><span>{email}</span></a>
              <div className="footer-contact-pill"><MapPin size={13} className="pill-icon green-icon" /><span>{location}</span></div>
            </div>
          </div>

          <div className="footer-nav-col">
            <h4 className="footer-col-title">NAVIGATION</h4>
            <ul className="footer-nav-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#skills">Skills</a></li>
              <li><a href="#education">Education</a></li>
              <li><a href="#achievements">Certificates</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div className="footer-social-col">
            <h4 className="footer-col-title">CONNECT &amp; FOLLOW</h4>
            <p className="social-sub-label">Official Social Channels:</p>
            <div className="footer-colored-socials">
              {social.github && <a href={social.github} target="_blank" rel="noopener noreferrer" className="social-btn github-btn" aria-label="GitHub" title="GitHub"><Github size={18} /></a>}
              {social.linkedin && <a href={social.linkedin} target="_blank" rel="noopener noreferrer" className="social-btn linkedin-btn" aria-label="LinkedIn" title="LinkedIn"><Linkedin size={18} /></a>}
              {social.instagram && <a href={social.instagram} target="_blank" rel="noopener noreferrer" className="social-btn instagram-btn" aria-label="Instagram" title="Instagram"><Instagram size={18} /></a>}
              {social.youtube && <a href={social.youtube} target="_blank" rel="noopener noreferrer" className="social-btn youtube-btn" aria-label="YouTube" title="YouTube"><Youtube size={18} /></a>}
              {social.twitter && <a href={social.twitter} target="_blank" rel="noopener noreferrer" className="social-btn x-btn" aria-label="Twitter / X" title="Twitter / X"><Twitter size={18} /></a>}
              <a href={`mailto:${email}`} className="social-btn gmail-btn" aria-label="Gmail" title="Gmail"><Mail size={18} /></a>
              {social.leetcode && <a href={social.leetcode} target="_blank" rel="noopener noreferrer" className="social-btn leetcode-btn" aria-label="LeetCode" title="LeetCode">LC</a>}
            </div>
          </div>
        </div>

        <div className="footer-bottom-bar">
          <div className="footer-copy-text">
            <span>Ac {year} <strong>{name}</strong>. All Rights Reserved.</span>
            <span className="copy-sep">•</span>
            <span className="built-tag">Built with <Sparkles size={11} className="sparkle-icon" /> Modern Web Technologies</span>
          </div>
          <button onClick={scrollTop} className="footer-back-to-top-btn" aria-label="Back to top" title="Scroll to top">
            <span>Back To Top</span><ArrowUp size={14} className="top-arrow-icon" />
          </button>
        </div>
      </div>
    </footer>
  )
}
