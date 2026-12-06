import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, ChevronLeft, ChevronRight, Maximize2, X, Globe, Github, Diamond } from 'lucide-react'
import { useProfile, useProjects, useProject } from '../hooks.js'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'

// mirrors original `ge` (simplified: no per-tech icon, keeps pill + spacing)
function TechPill({ label, index }) {
  return (
    <motion.div className="ref-tech-pill" whileHover={{ y: -3, scale: 1.03 }} transition={{ type: 'spring', stiffness: 400, damping: 17 }} key={index}>
      <span>{label}</span>
    </motion.div>
  )
}

// mirrors original `ye`
export default function ProjectDetailsPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { profile } = useProfile()
  const { projects } = useProjects()
  const { project, loading, error } = useProject(id)

  const [active, setActive] = useState(0)
  const [fullscreen, setFullscreen] = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0)
    if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true })
    document.documentElement.scrollTop = 0
    document.body.scrollTop = 0
    setActive(0)
  }, [id])

  if (loading) {
    return (
      <div className="ref-project-details-page">
        <Navbar profile={profile} projects={projects} />
        <div className="ref-loading-container"><div className="spinner" /><p>Loading project details...</p></div>
      </div>
    )
  }

  if (error || !project) {
    return (
      <div className="ref-project-details-page">
        <Navbar profile={profile} projects={projects} />
        <div className="container" style={{ padding: '80px 24px' }}>
          <Link to="/" className="ref-back-link"><ArrowLeft size={16} /> Back to Portfolio</Link>
          <div className="ref-error-box"><h3>Project Not Found</h3><p>{error || 'The requested project details could not be found.'}</p></div>
        </div>
        <Footer profile={profile} />
      </div>
    )
  }

  const { title, description, thumbnail, images = [], technologies = [], features = [], category, githubUrl, liveUrl, status } = project

  const gallery = []
  if (thumbnail) gallery.push({ id: 'thumb-main', url: thumbnail })
  if (images && images.length > 0) images.forEach((s, c) => { if (s.url && s.url !== thumbnail) gallery.push({ id: s.id || `img-${c}`, url: s.url }) })
  if (gallery.length === 1 && thumbnail) { for (let s = 2; s <= 6; s++) gallery.push({ id: `thumb-copy-${s}`, url: thumbnail }) }

  const prev = (e) => { if (e) e.stopPropagation(); if (gallery.length <= 1) return; setActive((c) => (c === 0 ? gallery.length - 1 : c - 1)) }
  const next = (e) => { if (e) e.stopPropagation(); if (gallery.length <= 1) return; setActive((c) => (c === gallery.length - 1 ? 0 : c + 1)) }

  const current = gallery[active]?.url || thumbnail
  const moreProjects = projects.filter((s) => String(s.id) !== String(id)).slice(0, 3)
  const shortDesc = description ? description.split('.').slice(0, 2).join('.') + '.' : 'A modern full-stack web application with secure authentication, intuitive dashboard, and scalable backend services.'

  return (
    <div className="ref-project-details-page">
      <Navbar profile={profile} projects={projects} />
      <div className="container ref-main-container">
        <motion.div className="ref-back-link-row" initial={{ opacity: 0, x: -15 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4 }}>
          <Link to="/" className="ref-back-link"><ArrowLeft size={16} /><span>BACK TO PORTFOLIO</span></Link>
        </motion.div>

        <div className="ref-hero-split-grid">
          <motion.div className="ref-gallery-col" initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}>
            <div className="ref-main-image-stage" onClick={() => setFullscreen(true)}>
              <AnimatePresence mode="wait">
                <motion.img src={current} alt={`${title} preview ${active + 1}`} className="ref-stage-img" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.02 }} transition={{ duration: 0.35 }} key={current} />
              </AnimatePresence>
              {gallery.length > 1 && (
                <>
                  <button onClick={prev} className="ref-carousel-arrow prev" aria-label="Previous image"><ChevronLeft size={20} /></button>
                  <button onClick={next} className="ref-carousel-arrow next" aria-label="Next image"><ChevronRight size={20} /></button>
                </>
              )}
              <div className="stage-expand-hint"><Maximize2 size={13} /><span>Click to Expand</span></div>
            </div>
            {gallery.length > 1 && (
              <div className="ref-thumbnails-grid">
                {gallery.map((s, c) => (
                  <motion.button onClick={() => setActive(c)} className={`ref-thumb-card ${c === active ? 'is-selected' : ''}`} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} key={s.id || c}>
                    <img src={s.url} alt={`Thumbnail ${c + 1}`} />
                  </motion.button>
                ))}
              </div>
            )}
          </motion.div>

          <motion.div className="ref-info-col" initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}>
            <div className="ref-category-wrapper"><span className="ref-category-tag">{category ? category.toUpperCase() : 'FULL STACK E-COMMERCE'}</span></div>
            <h1 className="ref-project-heading">{title}</h1>
            <p className="ref-short-description">{shortDesc}</p>
            <div className="ref-status-row"><span className="status-label">STATUS</span><span className="status-badge-completed"><span className="pulse-dot" />{status || 'Completed'}</span></div>
            {technologies && technologies.length > 0 && (
              <div className="ref-tech-stack-block"><span className="tech-stack-label">TECH STACK</span><div className="ref-tech-pills-flex">{technologies.map((s, c) => <TechPill key={c} label={s} index={c} />)}</div></div>
            )}
            <div className="ref-action-buttons-row">
              {liveUrl && <motion.a href={liveUrl} target="_blank" rel="noopener noreferrer" className="ref-btn live-btn" whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.97 }}><Globe size={15} /><span>LIVE SITE</span></motion.a>}
              {githubUrl && <motion.a href={githubUrl} target="_blank" rel="noopener noreferrer" className="ref-btn source-btn" whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.97 }}><Github size={16} /><span>SOURCE CODE</span></motion.a>}
            </div>
          </motion.div>
        </div>

        <motion.div className="ref-overview-section" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-50px' }} transition={{ duration: 0.5 }}>
          <h2 className="ref-section-title">OVERVIEW</h2>
          <div className="ref-overview-card-box">
            <div className="ref-overview-text-wrapper"><p className="ref-full-description">{description}</p></div>
            {features && features.length > 0 && (
              <div className="ref-key-features-wrapper"><h3 className="ref-features-title">Key Features</h3><ul className="ref-features-list">{features.map((s, c) => <motion.li className="ref-feature-item" initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.3, delay: c * 0.05 }} key={c}><Diamond size={12} className="diamond-bullet" /><span>{s}</span></motion.li>)}</ul></div>
            )}
          </div>
        </motion.div>

        {moreProjects.length > 0 && (
          <motion.div className="ref-more-projects-section" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-50px' }} transition={{ duration: 0.5 }}>
            <h2 className="ref-section-title">MORE PROJECTS</h2>
            <div className="ref-more-projects-grid">
              {moreProjects.map((s) => (
                <motion.div className="ref-more-card" onClick={() => navigate(`/project/${s.id}`)} whileHover={{ y: -8 }} transition={{ duration: 0.3 }} key={s.id}>
                  {s.thumbnail && <div className="more-card-img-frame"><img src={s.thumbnail} alt={s.title} loading="lazy" /></div>}
                  <div className="more-card-body"><span className="more-card-cat">{s.category || 'FULL STACK'}</span><h4 className="more-card-title">{s.title}</h4><p className="more-card-desc">{s.description}</p></div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>

      <AnimatePresence>
        {fullscreen && (
          <motion.div className="fullscreen-image-modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setFullscreen(false)}>
            <motion.div className="fullscreen-image-modal-content" initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} onClick={(s) => s.stopPropagation()}>
              <button className="close-fullscreen-btn" onClick={() => setFullscreen(false)}><X size={20} /></button>
              <img src={current} alt={`${title} Fullscreen`} className="fullscreen-modal-img" />
              {gallery.length > 1 && <div className="fullscreen-nav-bar"><button onClick={prev} className="modal-nav-btn"><ChevronLeft size={20} /></button><span className="modal-counter">{active + 1} / {gallery.length}</span><button onClick={next} className="modal-nav-btn"><ChevronRight size={20} /></button></div>}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer profile={profile} />
    </div>
  )
}
