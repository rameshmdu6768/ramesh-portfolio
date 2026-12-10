import {
  Briefcase,
  Bug,
  Database,
  Layout,
  Server,
  Webhook,
} from 'lucide-react'
import { portfolioData } from '../data/portfolioData'

const HIGHLIGHT_ICONS = {
  backend: Server,
  api: Webhook,
  frontend: Layout,
  database: Database,
  debugging: Bug,
  business: Briefcase,
}

export function About() {
  const { about, personal } = portfolioData

  return (
    <section id="about" className="section-block section-alt">
      <div className="container">
        <div className="row gy-5 align-items-start">
          <div className="col-lg-5">
            <span className="section-eyebrow">{about.eyebrow}</span>
            <h2 className="section-title mt-2 mb-4">{about.heading}</h2>

            <div className="d-flex flex-column gap-3 mb-4">
              {about.paragraphs.map((paragraph, index) => (
                <p className="section-body" key={index}>
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="surface-card p-4">
              <div className="row g-3">
                <div className="col-6">
                  <span className="meta-label d-block">Experience</span>
                  <span className="meta-value">{personal.experience}</span>
                </div>
                <div className="col-6">
                  <span className="meta-label d-block">Availability</span>
                  <span className="meta-value">{personal.availability}</span>
                </div>
                <div className="col-6">
                  <span className="meta-label d-block">Location</span>
                  <span className="meta-value">{personal.location}</span>
                </div>
                <div className="col-6">
                  <span className="meta-label d-block">Primary Stack</span>
                  <span className="meta-value">PHP · Laravel · React</span>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-7">
            <div className="row g-3">
              {about.highlights.map((item) => {
                const Icon = HIGHLIGHT_ICONS[item.key] || Server
                return (
                  <div className="col-md-6" key={item.key}>
                    <div className="surface-card h-100 p-4">
                      <div className="icon-badge mb-3">
                        <Icon size={20} aria-hidden="true" />
                      </div>
                      <h3 className="card-heading h5 mb-2">{item.title}</h3>
                      <p className="card-text mb-0">{item.description}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
