import { ArrowRight, Download, Mail, MapPin, Briefcase, Clock } from 'lucide-react'
import developerIllustration from '../assets/developer-illustration.svg'
import { portfolioData } from '../data/portfolioData'

export function Hero() {
  const { personal } = portfolioData

  return (
    <section id="home" className="hero-section">
      <div className="container">
        <div className="row align-items-center gy-5">
          <div className="col-lg-7">
            <div className="availability-pill d-inline-flex align-items-center gap-2 mb-3">
              <span className="status-dot" aria-hidden="true" />
              <span>{personal.availability}</span>
              <span className="pill-divider" aria-hidden="true">•</span>
              <span className="d-inline-flex align-items-center gap-1">
                <MapPin size={13} aria-hidden="true" />
                {personal.location}
              </span>
            </div>

            <p className="hero-name mb-2">{personal.name}</p>
            <h1 className="hero-title mb-3">{personal.role}</h1>
            <p className="hero-subtitle mb-3">{personal.headlineSubtitle}</p>
            <p className="hero-summary mb-4">{personal.summary}</p>

            <div className="d-flex flex-wrap gap-3 mb-4">
              <span className="hero-meta-chip d-inline-flex align-items-center gap-2">
                <Briefcase size={15} aria-hidden="true" />
                <span>{personal.experience} Experience</span>
              </span>
              <span className="hero-meta-chip d-inline-flex align-items-center gap-2">
                <Clock size={15} aria-hidden="true" />
                <span>{personal.availability}</span>
              </span>
            </div>

            <div className="d-flex flex-wrap gap-3 pt-1">
              <a
                href="#projects"
                className="btn btn-primary-glow d-inline-flex align-items-center gap-2 px-4 py-2.5"
              >
                <span>View My Projects</span>
                <ArrowRight size={17} aria-hidden="true" />
              </a>

              <a
                href={personal.resumeUrl}
                download={personal.resumeFileName}
                className="btn btn-outline-accent d-inline-flex align-items-center gap-2 px-4 py-2.5"
              >
                <Download size={17} aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              <a
                href="#contact"
                className="btn btn-ghost-subtle d-inline-flex align-items-center gap-2 px-4 py-2.5"
              >
                <Mail size={17} aria-hidden="true" />
                <span>Contact Me</span>
              </a>
            </div>
          </div>

          <div className="col-lg-5">
            <div className="hero-visual-card">
              <img
                src={developerIllustration}
                alt="PHP Laravel full-stack architecture code preview"
                className="img-fluid w-100"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
