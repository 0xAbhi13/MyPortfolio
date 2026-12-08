import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import { Menu, X, Award, ArrowRight, ChevronRight } from 'lucide-react'

const NAV = [
  { label: 'Home', key: 'home', path: '#home' },
  { label: 'About', key: 'about', path: '#about' },
  { label: 'Projects', key: 'projects', path: '#projects' },
  { label: 'Skills', key: 'skills', path: '#skills' },
  { label: 'Education', key: 'education', path: '#education' },
  { label: 'Social Links', key: 'socials', path: '#socials' },
  { label: 'Contact', key: 'contact', path: '#contact' },
]

// mirrors original `Z5`
export default function Navbar({ profile, projects }) {
  const [hovered, setHovered] = useState(null)
  const [progress, setProgress] = useState(0)
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    const attach = (lenis) => {
      const onScroll = ({ progress }) => setProgress(progress * 100)
      lenis.on('scroll', onScroll)
      return () => lenis.off('scroll', onScroll)
    }
    let cleanup
    if (window.__lenis) {
      cleanup = attach(window.__lenis)
    } else {
      const onReady = (e) => { cleanup = attach(e.detail) }
      window.addEventListener('lenis-ready', onReady, { once: true })
      return () => window.removeEventListener('lenis-ready', onReady)
    }
    return () => { if (cleanup) cleanup() }
  }, [])

  function onNav(e, item) {
    e.preventDefault()
    setOpen(false)

    if (item.key === 'home') {
      if (location.pathname !== '/') {
        navigate('/')
        setTimeout(() => {
          window.scrollTo({ top: 0, behavior: 'smooth' })
          if (window.__lenis) window.__lenis.scrollTo(0, { duration: 0.8 })
        }, 100)
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' })
        if (window.__lenis) window.__lenis.scrollTo(0, { duration: 0.8 })
      }
      return
    }

    const id = item.path.replace('#', '')
    const scrollToTarget = () => {
      const el = document.getElementById(id)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
      else window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    if (location.pathname !== '/') {
      navigate({ pathname: '/', hash: id })
      setTimeout(scrollToTarget, 100)
    } else {
      scrollToTarget()
    }
  }

  return (
    <nav className="navbar" id="navbar">
      <div className="nav-scroll-progress-line" style={{ width: `${progress}%` }} />
      <div className="container nav-container">
        <a href="/" onClick={(e) => onNav(e, { key: 'home', path: '#home' })} className="nav-logo">
          <img src="/favicon.svg" alt={`${profile?.name || 'Portfolio'} Logo`} />
          <span className="logo-name">{profile?.name || 'Portfolio'}<span>.</span></span>
        </a>

        <div className="nav-links">
          {NAV.map((item) => (
            <div
              className="nav-item-wrapper"
              key={item.key}
              onMouseEnter={() => setHovered(item.key)}
              onMouseLeave={() => setHovered(null)}
            >
              <a href={item.path} onClick={(e) => onNav(e, item)} className="nav-link">{item.label}</a>
            </div>
          ))}
        </div>

        <button
          type="button"
          className="nav-hamburger"
          onClick={() => setOpen((current) => !current)}
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
          aria-controls="nav-mobile-drawer"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>

        <a href="#achievements" onClick={(e) => onNav(e, { key: 'achievements', path: '#achievements' })} className="btn-certificate">
          <span className="btn-left"><Award size={20} strokeWidth={2} /></span>
          <span className="btn-label">Certificates</span>
          <span className="btn-arrows">
            <ArrowRight size={15} strokeWidth={2.5} className="arr-1" />
            <ChevronRight size={15} strokeWidth={2.5} className="arr-2" />
          </span>
        </a>
      </div>

      {open && (
        <div className="nav-mobile-drawer" id="nav-mobile-drawer">
          <div className="mobile-drawer-links">
            {NAV.map((item) => (
              <a
                key={item.key}
                href={item.path}
                onClick={(e) => onNav(e, item)}
                className="mobile-drawer-link"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="mobile-drawer-footer">
            <a
              href="#achievements"
              onClick={(e) => onNav(e, { key: 'achievements', path: '#achievements' })}
              className="mobile-cert-btn"
            >
              <Award size={20} /><span>Certificates</span>
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}
