import { useEffect, useState } from 'react'
import { Code2, Download, Menu, X } from 'lucide-react'
import { portfolioData } from '../data/portfolioData'

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  const { personal, navLinks } = portfolioData

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24)

      const scrollPosition = window.scrollY + 120
      for (let i = navLinks.length - 1; i >= 0; i -= 1) {
        const sectionEl = document.getElementById(navLinks[i].id)
        if (sectionEl && sectionEl.offsetTop <= scrollPosition) {
          setActiveSection(navLinks[i].id)
          break
        }
      }
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [navLinks])

  const handleNavClick = () => {
    setMenuOpen(false)
  }

  return (
    <header className={`site-navbar sticky-top ${scrolled ? 'is-scrolled' : ''}`}>
      <nav className="navbar navbar-expand-lg navbar-dark py-3" aria-label="Main navigation">
        <div className="container">
          <a
            className="navbar-brand d-flex align-items-center gap-2 fw-bold"
            href="#home"
            onClick={handleNavClick}
          >
            <span className="brand-icon-wrap">
              <Code2 size={18} aria-hidden="true" />
            </span>
            <span>{personal.name}</span>
          </a>

          <button
            className="navbar-toggler border-0 shadow-none"
            type="button"
            aria-controls="mainNavbar"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          <div
            className={`collapse navbar-collapse ${menuOpen ? 'show' : ''}`}
            id="mainNavbar"
          >
            <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-1 mt-3 mt-lg-0">
              {navLinks.map((link) => (
                <li className="nav-item" key={link.id}>
                  <a
                    className={`nav-link px-3 py-2 ${
                      activeSection === link.id ? 'active' : ''
                    }`}
                    href={`#${link.id}`}
                    onClick={handleNavClick}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="nav-item ms-lg-2 mt-2 mt-lg-0">
                <a
                  className="btn btn-primary-glow btn-sm d-inline-flex align-items-center gap-2 px-3 py-2"
                  href={personal.resumeUrl}
                  download={personal.resumeFileName}
                >
                  <Download size={15} aria-hidden="true" />
                  <span>Resume</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  )
}
