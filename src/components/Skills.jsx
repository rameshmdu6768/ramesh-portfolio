import { Database, LayoutGrid, ServerCog, Wrench } from 'lucide-react'
import { portfolioData } from '../data/portfolioData'

const CATEGORY_ICONS = {
  Backend: ServerCog,
  Frontend: LayoutGrid,
  Database: Database,
  Tools: Wrench,
}

export function Skills() {
  const { skills } = portfolioData

  return (
    <section id="skills" className="section-block">
      <div className="container">
        <div className="section-header mb-5">
          <span className="section-eyebrow">Technical Skills</span>
          <h2 className="section-title mt-2 mb-2">Core Technologies &amp; Tooling</h2>
          <p className="section-lead mb-0">
            Structured backend engineering paired with clean frontend interfaces and
            relational database management.
          </p>
        </div>

        <div className="row g-4">
          {skills.map((group) => {
            const Icon = CATEGORY_ICONS[group.category] || ServerCog
            return (
              <div className="col-md-6 col-xl-3" key={group.category}>
                <div className="surface-card h-100 p-4 d-flex flex-column">
                  <div className="d-flex align-items-center gap-3 mb-3">
                    <div className="icon-badge">
                      <Icon size={20} aria-hidden="true" />
                    </div>
                    <h3 className="card-heading h5 mb-0">{group.category}</h3>
                  </div>

                  <p className="card-text small mb-4">{group.description}</p>

                  <div className="d-flex flex-wrap gap-2 mt-auto">
                    {group.items.map((skill) => (
                      <span className="skill-pill" key={skill}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
