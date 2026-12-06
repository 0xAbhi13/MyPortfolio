import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Sparkles, Server, Layers, Cpu, Cloud, ArrowUpRight, Download, Building2 } from 'lucide-react'

const ROTATING = [
  { title: '01. Full-Stack Architecture', text: 'Specializing in end-to-end web architecture, I bridge the gap between high-performance backends and interactive frontend experiences. Committed to writing clean, maintainable, and production-ready code.' },
  { title: '02. Frontend Craft & UI/UX', text: 'Crafting pixel-perfect, responsive web interfaces with React and SCSS. Focused on micro-animations, fast load times, and intuitive design systems that deliver an extraordinary user experience.' },
  { title: '03. Scalable Backend & APIs', text: 'Building robust REST & GraphQL APIs, resilient microservices, and high-concurrency database models using Node.js, Express, and MongoDB for seamless data flow.' },
  { title: '04. Cloud Infrastructure & DevOps', text: 'Leveraging Docker, Kubernetes, and AWS cloud workflows to deploy secure, containerized applications with automated CI/CD pipelines and high system availability.' },
]

// mirrors original `xs`
export default function About({ profile }) {
  const [animate, setAnimate] = useState(false)
  const [index, setIndex] = useState(0)
  const [fading, setFading] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => setAnimate(e.isIntersecting), { threshold: 0.15 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    const id = setInterval(() => {
      setFading(true)
      setTimeout(() => { setIndex((i) => (i + 1) % ROTATING.length); setFading(false) }, 250)
    }, 4500)
    return () => clearInterval(id)
  }, [])

  if (!profile) return null

  const { role, resumeUrl } = profile

  return (
    <section className={`section about-section ${animate ? 'animate-in' : ''}`} id="about" ref={ref}>
      <div className="container about-container">
        <div className="about-content">
          <div className="about-tag-row"><span className="about-section-tag">// ABOUT ME</span><span className="about-tag-line" /></div>
          <h2 className="about-main-title">{role || 'Full-Stack Developer'}</h2>

          <div className="about-rotating-box">
            <div className="rotating-box-header"><span className="rotating-box-title"><Sparkles size={13} className="rotating-sparkle-icon" />{ROTATING[index].title}</span></div>
            <p className={`rotating-text ${fading ? 'fade-out' : 'fade-in'}`}>"{ROTATING[index].text}"</p>
            <div className="about-bio-dots">{ROTATING.map((_, i) => <span key={i} className={`bio-dot-bar ${i === index ? 'active' : ''}`} />)}</div>
          </div>

          <div className="about-tech-grid">
            <div className="tech-chip"><Building2 size={15} color="#0070f3" /><span>REACT.JS</span></div>
            <div className="tech-chip"><Server size={15} color="#22c55e" /><span>NODE.JS</span></div>
            <div className="tech-chip"><Layers size={15} color="#121212" /><span>EXPRESS</span></div>
            <div className="tech-chip"><Cpu size={15} color="#6366f1" /><span>SYSTEM DESIGN</span></div>
            <div className="tech-chip"><Cloud size={15} color="#0284c7" /><span>CLOUD &amp; DEVOPS</span></div>
          </div>

          <div className="about-stats-strip">
            <div className="stat-metric"><span className="stat-num">25+</span><span className="stat-lbl">Projects Built</span></div>
            <div className="stat-divider" />
            <div className="stat-metric"><span className="stat-num">100%</span><span className="stat-lbl">Code Quality</span></div>
            <div className="stat-divider" />
            <div className="stat-metric"><span className="stat-num">Full-Stack</span><span className="stat-lbl">Architecture</span></div>
          </div>

          <div className="about-actions">
            <a href="#contact" className="btn btn-dark">Contact Me <ArrowUpRight size={15} /></a>
            {resumeUrl && <a href={resumeUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline-dark"><Download size={14} /> Download CV</a>}
          </div>
        </div>

        <div className="about-image-wrapper">
          <div className="about-image-frame"><img src={profile.profileImage || '/assets/about_profile-LfvF4PEn.jpg'} alt={profile.name || 'Profile'} /></div>
        </div>
      </div>
    </section>
  )
}
