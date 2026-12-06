import { useNavigate } from 'react-router'
import { ArrowRight } from 'lucide-react'

// mirrors original `F`
export default function ProjectCard({ project, index }) {
  const navigate = useNavigate()
  const { id, title, shortDescription, thumbnail, technologies = [], category } = project

  return (
    <div className="project-card" onClick={() => navigate(`/project/${id}`)}>
      <div className="card-shine-effect" />
      <div className="card-hover-overlay"><span className="view-details-btn">View Details <ArrowRight size={16} /></span></div>
      <div className="card-image">
        {thumbnail && <img src={thumbnail} alt={title} loading="lazy" />}
        <span className="card-index-watermark">{String(index).padStart(2, '0')}</span>
      </div>
      <div className="card-body">
        <div className="card-title-row"><h3 className="card-title">{title}</h3><span className="card-category-pill">{category || 'AI & FULL STACK'}</span></div>
        <p className="card-description">{shortDescription}</p>
        <div className="card-tech-row">
          {technologies.slice(0, 3).map((t, i) => <span className="tech-pill-badge" key={i}>{t}</span>)}
          {technologies.length > 3 && <span className="tech-pill-badge extra">+{technologies.length - 3}</span>}
        </div>
      </div>
    </div>
  )
}
