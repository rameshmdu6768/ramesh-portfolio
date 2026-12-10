import { Building2, CheckCircle2 } from 'lucide-react'
import { portfolioData } from '../data/portfolioData'

export function Experience() {
  const { experience } = portfolioData

  return (
    <section id="experience" className="section-block section-alt">
      <div className="container">
        <div className="section-header mb-5">
          <span className="section-eyebrow">Work Experience</span>
          <h2 className="section-title mt-2 mb-2">Professional Experience</h2>
          <p className="section-lead mb-0">
            3.6 years of experience delivering Laravel web applications, REST APIs,
            and business management software.
          </p>
        </div>

        <div className="row g-4">
          {experience.map((job) => (
            <div className="col-lg-6" key={job.company}>
              <article className="surface-card h-100 p-4 p-md-5">
                <div className="d-flex align-items-start gap-3 mb-4">
                  <div className="icon-badge flex-shrink-0">
                    <Building2 size={20} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="card-heading h4 mb-1">{job.role}</h3>
                    <p className="company-name mb-1">{job.company}</p>
                    {job.period && (
                      <p className="meta-label mb-1">{job.period}</p>
                    )}
                    <p className="card-text small mb-0">{job.focus}</p>
                  </div>
                </div>

                <h4 className="meta-label mb-3">Key Responsibilities</h4>
                <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
                  {job.responsibilities.map((item, idx) => (
                    <li className="d-flex align-items-start gap-2 card-text" key={idx}>
                      <CheckCircle2
                        size={16}
                        className="accent-icon flex-shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
