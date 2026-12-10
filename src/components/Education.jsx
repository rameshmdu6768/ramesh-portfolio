import { GraduationCap } from 'lucide-react'
import { portfolioData } from '../data/portfolioData'

export function Education() {
  const { education } = portfolioData

  return (
    <section id="education" className="section-block section-alt">
      <div className="container">
        <div className="section-header mb-5">
          <span className="section-eyebrow">Education</span>
          <h2 className="section-title mt-2 mb-2">Academic Background</h2>
        </div>

        <div className="row g-4">
          {education.map((edu) => (
            <div className="col-lg-6" key={edu.degree}>
              <div className="surface-card h-100 p-4 p-md-5 d-flex flex-column flex-sm-row align-items-start gap-4">
                <div className="icon-badge icon-badge-lg flex-shrink-0">
                  <GraduationCap size={24} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="card-heading h4 mb-2">{edu.degree}</h3>
                  <p className="company-name mb-2">{edu.institution}</p>
                  <p className="card-text mb-0">{edu.note}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
