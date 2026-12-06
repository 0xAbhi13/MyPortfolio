import { Link } from 'react-router'
import { ArrowLeft, Folder } from 'lucide-react'
import { useProfile, useProjects } from '../hooks.js'
import Navbar from '../components/Navbar.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import Footer from '../components/Footer.jsx'

// Mobile "VEDA Technology" folder target — shows ALL VEDA internship projects.
export default function VedaProjectsPage() {
  const { profile } = useProfile()
  const { projects, loading } = useProjects()

  const veda = projects.filter((p) => p.folder === 'veda')

  return (
    <div className="ref-project-details-page">
      <Navbar profile={profile} projects={projects} />

      <div className="container ref-main-container" style={{ padding: '80px 24px' }}>
        <div className="ref-back-link-row">
          <Link to="/" className="ref-back-link"><ArrowLeft size={16} /><span>BACK TO PORTFOLIO</span></Link>
        </div>

        <div className="projects-header">
          <h2 className="projects-main-heading"><Folder size={28} /> <span>VEDA TECHNOLOGY</span></h2>
        </div>
        <p className="ref-short-description" style={{ margin: '8px 0 24px' }}>
          {loading ? 'Loading…' : `${veda.length} VEDA Technology internship projects`}
        </p>

        <div className="projects-mobile-list relative-z" style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
          {veda.map((p, i) => <ProjectCard key={`veda-${p.id}-${i}`} project={p} index={i + 1} />)}
          {!loading && veda.length === 0 && <p>No VEDA projects found.</p>}
        </div>
      </div>

      <Footer profile={profile} />
    </div>
  )
}
