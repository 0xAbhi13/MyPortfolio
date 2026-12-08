import { Link } from 'react-router'
import { ArrowLeft, Folder } from 'lucide-react'
import { useProfile, useProjects } from '../hooks.js'
import Navbar from '../components/Navbar.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import Footer from '../components/Footer.jsx'

// Phone-only separate page for remaining non-VEDA projects.
export default function ProjectsPage() {
  const { profile } = useProfile()
  const { projects, loading } = useProjects()

  const otherProjects = projects.filter((p) => p.folder !== 'veda' && p.id !== 'attendx')

  return (
    <div className="ref-project-details-page">
      <Navbar profile={profile} projects={projects} />

      <div className="container ref-main-container" style={{ padding: '80px 24px' }}>
        <div className="ref-back-link-row">
          <Link to="/" className="ref-back-link"><ArrowLeft size={16} /><span>BACK TO PORTFOLIO</span></Link>
        </div>

        <div className="projects-header">
          <h2 className="projects-main-heading"><Folder size={28} /> <span>OTHER PROJECTS</span></h2>
        </div>
        <p className="ref-short-description" style={{ margin: '8px 0 24px' }}>
          {loading ? 'Loading…' : `${otherProjects.length} additional projects`}
        </p>

        <section className="projects-section" style={{ padding: 0 }}>
          <div className="projects-mobile-list relative-z">
            {otherProjects.map((p, i) => <ProjectCard key={`other-${p.id}-${i}`} project={p} index={i + 1} />)}
            {!loading && otherProjects.length === 0 && <p>No other projects found.</p>}
          </div>
        </section>
      </div>

      <Footer profile={profile} />
    </div>
  )
}
