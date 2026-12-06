import { Link } from 'react-router'
import { Folder } from 'lucide-react'
import ProjectCard from './ProjectCard.jsx'

// mirrors original `js`, + mobile "VEDA Technology" folder on phone
export default function Projects({ projects }) {
  if (!projects || projects.length === 0) return null

  // VEDA internship projects (folder === 'veda') are the 30 VEDA tasks
  const veda = projects.filter((p) => p.folder === 'veda')
  const main = projects.filter((p) => p.folder !== 'veda')

  // desktop marquee uses ALL projects (unchanged)
  const tripled = [...projects, ...projects, ...projects]

  return (
    <section className="section projects-section" id="projects">
      <div className="projects-ambient-glow" />
      <div className="container relative-z">
        <div className="projects-header"><h2 className="projects-main-heading"><span>SELECTED</span><br className="mobile-heading-break" /><span> PROJECTS</span></h2></div>
      </div>

      {/* desktop */}
      <div className="projects-marquee-wrap relative-z">
        <div className="projects-marquee-track">
          {tripled.map((p, i) => <ProjectCard key={`${p.id}-${i}`} project={p} index={(i % projects.length) + 1} />)}
        </div>
      </div>

      {/* phone */}
      <div className="projects-mobile-list relative-z">
        {main.map((p, i) => <ProjectCard key={`mobile-${p.id}-${i}`} project={p} index={i + 1} />)}

        {/* on phone: VEDA technology projects in 1 folder -> opens another page with all VEDA projects */}
        {veda.length > 0 && (
          <Link to="/veda" className="project-card veda-folder-card" aria-label={`VEDA Technology — ${veda.length} projects`}>
            <div className="card-shine-effect" />
            <div className="card-hover-overlay"><span className="view-details-btn">Open Folder</span></div>
            <div className="card-image veda-folder-image">
              <Folder size={48} className="veda-folder-icon" />
              <span className="card-index-watermark">{String(veda.length).padStart(2, '0')}</span>
            </div>
            <div className="card-body">
              <div className="card-title-row">
                <h3 className="card-title">VEDA Technology</h3>
                <span className="card-category-pill">VEDA INTERNSHIP</span>
              </div>
              <p className="card-description">{veda.length} projects in 1 folder — tap to see all VEDA Technology internship projects.</p>
              <div className="card-tech-row"><span className="tech-pill-badge">VEDA</span><span className="tech-pill-badge">Web</span><span className="tech-pill-badge extra">+{veda.length}</span></div>
            </div>
          </Link>
        )}
      </div>
    </section>
  )
}
