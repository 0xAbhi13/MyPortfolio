import { motion } from 'framer-motion'
import { Building2, CircleCheck, Sparkles, Award, Calendar, ShieldCheck } from 'lucide-react'

function fallbackHighlights(degree, field) {
  const s = `${degree} ${field}`.toLowerCase()
  if (s.includes('computer') || s.includes('software') || s.includes('it') || s.includes('tech')) {
    return ['Data Structures & Algorithms', 'System Design & Architecture', 'Database Management Systems', 'Object-Oriented Programming', 'Web Technologies & APIs', 'Software Engineering']
  }
  return ['Core Specialization Modules', 'Applied Practical Projects', 'Research & Development', 'Technical Problem Solving']
}

function EducationCard({ edu, index }) {
  const highlights = edu.highlights?.length ? edu.highlights : fallbackHighlights(edu.degree, edu.fieldOfStudy)
  return (
    <motion.div
      className="education-timeline-card"
      initial={{ opacity: 0, x: -40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: false, amount: 0.15 }}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{ y: -4, transition: { duration: 0.25 } }}
    >
      <div className="edu-timeline-node"><span className="edu-node-dot" /></div>
      <div className="edu-card-box">
        <div className="edu-card-shine" />
        <div className="edu-card-header">
          <div className="edu-degree-group">
            <div className="edu-icon-badge"><Award size={22} /></div>
            <div>
              <div className="edu-status-pill"><CircleCheck size={11} /><span>OFFICIAL QUALIFICATION</span></div>
              <h3 className="edu-degree-title">{edu.degree}</h3>
              {edu.fieldOfStudy && <span className="edu-field-pill"><Sparkles size={12} style={{ marginRight: '6px' }} />{edu.fieldOfStudy}</span>}
            </div>
          </div>
          <div className="edu-date-badge"><Calendar size={13} /><span>{edu.startDate} — {edu.endDate}</span></div>
        </div>

        <div className="edu-institution-row">
          <div className="inst-info"><Building2 size={16} className="edu-inst-icon" /><span className="edu-institution-name">{edu.institution}</span></div>
          {edu.grade && <span className="edu-grade-tag"><Award size={12} />Grade: {edu.grade}</span>}
        </div>

        {edu.description && <p className="edu-description-text">{edu.description}</p>}

        <div className="edu-coursework-block">
          <span className="coursework-label">Key Core Modules &amp; Specialization:</span>
          <div className="coursework-pills">{highlights.map((h, i) => <span className="coursework-pill" key={i}><Sparkles size={10} className="pill-star-icon" />{h}</span>)}</div>
        </div>

        <div className="edu-card-footer">
          <div className="edu-verification-badge"><ShieldCheck size={14} className="badge-shield-icon" /><span>Verified Academic Record</span></div>
        </div>
      </div>
    </motion.div>
  )
}

// mirrors original `ks`
export default function Education({ profile }) {
  if (!profile || !profile.education || profile.education.length === 0) return null
  const { education } = profile

  return (
    <section className="section education-section" id="education">
      <div className="container">
        <motion.div className="education-header" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, amount: 0.3 }} transition={{ duration: 0.7 }}>
          <div className="education-tag-row"><span className="education-section-tag"><span className="tag-pulse-dot" />// ACADEMIC BACKGROUND &amp; DEGREES</span></div>
          <h2 className="education-main-heading">EDUCATION &amp; <span className="heading-accent">QUALIFICATIONS</span></h2>
          <p className="education-subheading">Formal academic degrees, specialized computer science foundations, and software engineering coursework.</p>
        </motion.div>
        <div className="education-timeline-wrapper">
          <div className="edu-timeline-line" />
          <div className="education-cards-list">{education.map((edu, i) => <EducationCard key={edu.id || i} edu={edu} index={i} />)}</div>
        </div>
      </div>
    </section>
  )
}
