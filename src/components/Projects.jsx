import { Link } from 'react-router'
import { Folder } from 'lucide-react'
import ProjectCard from './ProjectCard.jsx'

// mirrors original `js`, + mobile "VEDA Technology" folder on phone
export default function Projects({ projects }) {
  if (!projects || projects.length === 0) return null

  // VEDA internship projects (folder === 'veda') are the 30 VEDA tasks
  const veda = projects.filter((p) => p.folder === 'veda')
  const attendxProject = projects.find((p) => p.id === 'attendx')
  const main = projects.filter((p) => p.folder !== 'veda' && p.id !== 'attendx')
  const vedaThumbnail = veda.find((p) => p.thumbnail)?.thumbnail || ''
  const projectsThumbnail = main.find((p) => p.thumbnail)?.thumbnail || ''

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

      {/* phone: AttendX + VEDA Technology folder + separate page for remaining projects */}
      <div className="projects-mobile-list relative-z">
        {/* on phone: AttendX stays a standalone project, not inside Other Projects */}
        {attendxProject && <ProjectCard key="mobile-attendx" project={attendxProject} index={1} />}

        {veda.length > 0 && (
          <Link to="/veda" className="project-card veda-folder-card" aria-label={`VEDA Technology — ${veda.length} projects`}>
            <div className="card-shine-effect" />
            <div className="card-hover-overlay"><span className="view-details-btn">Open Folder</span></div>
            <div className="card-image veda-folder-image">
              {vedaThumbnail ? (
                <img src={vedaThumbnail} alt="VEDA Technology projects" loading="lazy" />
              ) : (
                <Folder size={48} className="veda-folder-icon" />
              )}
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

        {/* phone-only: remaining projects on a separate page */}
        {main.length > 0 && (
          <Link to="/projects" className="project-card projects-folder-card" aria-label={`Other projects — ${main.length} projects`}>
            <div className="card-shine-effect" />
            <div className="card-hover-overlay"><span className="view-details-btn">Open Projects</span></div>
            <div className="card-image projects-folder-image">
              {projectsThumbnail ? (
                <img src={projectsThumbnail} alt="Other projects" loading="lazy" />
              ) : (
                <Folder size={48} className="projects-folder-icon" />
              )}
              <span className="card-index-watermark">{String(main.length).padStart(2, '0')}</span>
            </div>
            <div className="card-body">
              <div className="card-title-row">
                <h3 className="card-title">Other Projects</h3>
                <span className="card-category-pill">PHONE VIEW</span>
              </div>
              <p className="card-description">{main.length} additional projects on a separate page.</p>
              <div className="card-tech-row"><span className="tech-pill-badge">Web</span><span className="tech-pill-badge">AI</span><span className="tech-pill-badge extra">+{main.length}</span></div>
            </div>
          </Link>
        )}
      </div>
    </section>
  )
}
