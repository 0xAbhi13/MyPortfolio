import { useEffect } from 'react'
import { useProfile, useProjects } from '../hooks.js'
import Navbar from '../components/Navbar.jsx'
import Hero from '../components/Hero.jsx'
import About from '../components/About.jsx'
import Skills from '../components/Skills.jsx'
import Projects from '../components/Projects.jsx'
import Education from '../components/Education.jsx'
import Achievements from '../components/Achievements.jsx'
import Contact from '../components/Contact.jsx'
import Footer from '../components/Footer.jsx'

// mirrors original `Rs`
export default function HomePage() {
  const { profile, loading, error } = useProfile()
  const { projects, loading: projectsLoading } = useProjects()

  useEffect(() => {
    if (window.location.hash) {
      const id = window.location.hash.replace('#', '')
      const el = document.getElementById(id)
      if (el) setTimeout(() => { el.scrollIntoView({ behavior: 'smooth' }) }, 150)
    }
  }, [])

  if (loading || projectsLoading) {
    return (
      <div className="loading-container">
        <div className="spinner" />
        <p>Loading portfolio data...</p>
      </div>
    )
  }

  if (error || !profile) {
    return (
      <div className="error-container">
        <h3>Could not load portfolio</h3>
        <p>{error || 'Profile information is missing.'}</p>
        <p style={{ fontSize: '0.85rem', color: '#6b7280', marginTop: '12px' }}>Could not load local data. Check `public/data/profile.json` and `public/data/projects.json`.</p>
      </div>
    )
  }

  return (
    <div className="app-layout">
      <Navbar profile={profile} projects={projects} />
      <Hero profile={profile} />
      <main className="main-content-flow">
        <About profile={profile} />
        <Skills profile={profile} />
        <Projects projects={projects} />
        <div className="post-projects-flow">
          <Education profile={profile} />
          <Achievements profile={profile} />
          <Contact profile={profile} />
          <Footer profile={profile} />
        </div>
      </main>
    </div>
  )
}
