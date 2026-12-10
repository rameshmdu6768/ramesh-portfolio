import { useEffect, useState } from 'react'
import { ArrowUp, Code2 } from 'lucide-react'
import { GithubIcon } from './BrandIcons'
import { portfolioData } from '../data/portfolioData'

export function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false)
  const { personal, contact, navLinks } = portfolioData
  const currentYear = new Date().getFullYear()

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 360)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <footer className="site-footer py-5">
        <div className="container">
          <div className="row gy-4 align-items-center justify-content-between">
            <div className="col-md-5">
              <div className="d-flex align-items-center gap-2 fw-bold text-light mb-2">
                <span className="brand-icon-wrap">
                  <Code2 size={16} aria-hidden="true" />
                </span>
                <span>{personal.name}</span>
              </div>
              <p className="card-text small mb-0">
                {personal.role} · {personal.experience} Experience · {personal.location}
              </p>
            </div>

            <div className="col-md-7 d-flex flex-wrap justify-content-md-end align-items-center gap-3">
              {navLinks.map((link) => (
                <a key={link.id} href={`#${link.id}`} className="footer-link small">
                  {link.label}
                </a>
              ))}
              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-accent btn-sm d-inline-flex align-items-center gap-1"
                aria-label="GitHub profile"
              >
                <GithubIcon size={15} />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          <hr className="footer-divider my-4" />

          <div className="d-flex flex-column flex-sm-row justify-content-between align-items-center gap-2 small card-text">
            <p className="mb-0">
              &copy; {currentYear} {personal.name}. Built with React.js, Vite &amp;
              Bootstrap 5.
            </p>
            <button
              type="button"
              onClick={scrollToTop}
              className="btn btn-link footer-link p-0 d-inline-flex align-items-center gap-1 text-decoration-none"
            >
              <span>Back to top</span>
              <ArrowUp size={14} aria-hidden="true" />
            </button>
          </div>
        </div>
      </footer>

      {showScrollTop && (
        <button
          type="button"
          onClick={scrollToTop}
          className="scroll-top-fab"
          aria-label="Scroll to top"
          title="Scroll to top"
        >
          <ArrowUp size={19} aria-hidden="true" />
        </button>
      )}
    </>
  )
}
