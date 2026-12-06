import { motion } from 'framer-motion'
import SkillIcon from '../skillIcons.jsx'

const CATEGORIES = [
  { key: 'frontend', label: 'FRONTEND DEVELOPMENT' },
  { key: 'backend', label: 'BACKEND ARCHITECTURE' },
  { key: 'database', label: 'DATABASE & STORAGE' },
  { key: 'devops', label: 'DEVOPS & CLOUD' },
  { key: 'other', label: 'TOOLS & OTHER' },
]

const headerVariants = { hidden: { opacity: 0, y: -20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }
const rowVariants = { hidden: { opacity: 0, x: -30 }, visible: (c) => ({ opacity: 1, x: 0, transition: { duration: 0.5, delay: c * 0.1, ease: 'easeOut' } }) }
const cardVariants = { hidden: { opacity: 0, scale: 0.9, y: 15 }, visible: (c) => ({ opacity: 1, scale: 1, y: 0, transition: { duration: 0.35, delay: c * 0.05, ease: 'easeOut' } }) }

function SkillCard({ name, index }) {
  return (
    <motion.div
      className="skill-card-box"
      custom={index}
      variants={cardVariants}
      whileHover={{ scale: 1.05, translateY: -3, transition: { duration: 0.2 } }}
    >
      <div className="skill-card-icon-container"><SkillIcon name={name} /></div>
      <span className="skill-card-title">{name}</span>
    </motion.div>
  )
}

function CategoryRow({ category, skills, index }) {
  if (!skills || skills.length === 0) return null
  return (
    <motion.div className="skill-timeline-row" custom={index} variants={rowVariants} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.15 }}>
      <div className="timeline-node"><span className="timeline-dot" /></div>
      <div className="category-content-wrap">
        <h3 className="category-title">{category.label}</h3>
        <motion.div className="skills-cards-grid" initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.1 }}>
          {skills.map((name, i) => <SkillCard key={i} name={name} index={i} />)}
        </motion.div>
      </div>
    </motion.div>
  )
}

// mirrors original `ys` + per-skill icons
export default function Skills({ profile }) {
  if (!profile) return null
  const skills = profile.skills || {}
  if (!CATEGORIES.some(({ key }) => (skills[key]?.length || 0) > 0)) return null

  return (
    <section className="section skills-section-dark" id="skills">
      <div className="skills-container">
        <motion.div className="skills-top-header" variants={headerVariants} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.3 }}>
          <div className="skills-badge"><span className="skills-live-dot" />// EXPERTISE &amp; TECH STACK</div>
          <h2 className="skills-hero-heading">SKILLS &amp; TOOLS</h2>
        </motion.div>
        <div className="skills-timeline-wrapper">
          <div className="timeline-vertical-line" />
          <div className="skills-rows-container">
            {CATEGORIES.map((cat, i) => (skills[cat.key]?.length || 0) > 0 ? <CategoryRow key={cat.key} category={cat} skills={skills[cat.key]} index={i} /> : null)}
          </div>
        </div>
      </div>
    </section>
  )
}

