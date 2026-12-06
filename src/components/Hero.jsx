import { useEffect, useRef, useState } from 'react'
import { MapPin, Mail, ArrowRight, FileText } from 'lucide-react'

// mirrors original `hs`
export default function Hero({ profile }) {
  const [animate, setAnimate] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => setAnimate(e.isIntersecting), { threshold: 0.15 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  if (!profile) return null

  const { name, headline, role, shortBio, location, email, resumeUrl } = profile

  return (
    <section className={`hero-section ${animate ? 'animate-in' : ''}`} id="home" ref={ref}>
      <div className="hero-ambient-glow" />
      <div className="hero-marquee-wrap" aria-hidden="true">
        <div className="hero-marquee-track">
          {[...Array(4)].map((_, i) => (
            <span className="hero-marquee-item" key={i}>
              {(name || '').toUpperCase()} <span className="marquee-dot">•</span> {(role || headline || '').toUpperCase()} <span className="marquee-dot">•</span>
            </span>
          ))}
        </div>
      </div>

      <div className="container hero-container">
        <div className="hero-content">
          <p className="hero-greeting">Hello, I'm</p>
          <h1 className="hero-name">
            <span className="name-text-wrapper">
              {name}
              <span className="text-shine-overlay" aria-hidden="true" />
            </span>
          </h1>
          <h2 className="hero-title">{headline || role}</h2>
          <p className="hero-bio">{shortBio}</p>

          <div className="hero-meta">
            {location && (
              <div className="hero-meta-row"><MapPin size={14} color="#ffffff" className="meta-icon" /><span>{location}</span></div>
            )}
            {email && (
              <div className="hero-meta-row"><Mail size={14} color="#ffffff" className="meta-icon" /><a href={`mailto:${email}`}>{email}</a></div>
            )}
          </div>

          <div className="hero-ctas">
            <a href="#projects" className="btn btn-primary"><span>Selected Projects</span><ArrowRight size={14} className="btn-arrow" /></a>
            <a href="#contact" className="btn btn-secondary">Contact Me</a>
            {resumeUrl && (
              <a href={resumeUrl} target="_blank" rel="noopener noreferrer" className="btn btn-accent"><FileText size={14} /> Resume</a>
            )}
          </div>
        </div>
      </div>

      <div className="hero-scroll-hint">
        <span>Scroll Down</span>
        <div className="scroll-arrow"><span /><span /><span /></div>
      </div>
    </section>
  )
}
