import { useState } from 'react'
import { CheckCircle2, Clock, FolderGit2, Layers } from 'lucide-react'
import { GithubIcon } from './BrandIcons'
import { portfolioData } from '../data/portfolioData'

const FILTERS = ['All', 'Completed', 'Open Source']

export function Projects() {
  const [activeFilter, setActiveFilter] = useState('All')
  const { projects } = portfolioData

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : activeFilter === 'Open Source'
        ? projects.filter((project) => Boolean(project.githubUrl))
        : projects.filter((project) => project.status === activeFilter)

  return (
    <section id="projects" className="section-block">
      <div className="container">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-4 mb-5">
          <div className="section-header mb-0">
            <span className="section-eyebrow">My Projects</span>
            <h2 className="section-title mt-2 mb-2">Selected Applications</h2>
            <p className="section-lead mb-0">
              Completed production-oriented systems alongside applications currently
              under active development.
            </p>
          </div>

          <div
            className="filter-group d-inline-flex flex-wrap gap-2"
            role="group"
            aria-label="Filter projects by status"
          >
            {FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                className={`filter-btn ${activeFilter === filter ? 'active' : ''}`}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="row g-4">
          {filteredProjects.map((project) => {
            const isCompleted = project.status === 'Completed'

            return (
              <div className="col-lg-6" key={project.id}>
                <article className="surface-card project-card h-100 p-4 d-flex flex-column">
                  <div className="d-flex justify-content-between align-items-start gap-3 mb-3">
                    <div className="icon-badge">
                      <FolderGit2 size={20} aria-hidden="true" />
                    </div>

                    <span
                      className={`status-badge d-inline-flex align-items-center gap-1 ${
                        isCompleted ? 'status-completed' : 'status-in-progress'
                      }`}
                    >
                      {isCompleted ? (
                        <CheckCircle2 size={14} aria-hidden="true" />
                      ) : (
                        <Clock size={14} aria-hidden="true" />
                      )}
                      <span>{project.status}</span>
                    </span>
                  </div>

                  <h3 className="card-heading h4 mb-2">{project.title}</h3>
                  <p className="card-text mb-3">{project.description}</p>

                  {project.highlights && project.highlights.length > 0 && (
                    <div className="mb-4">
                      <span className="meta-label d-inline-flex align-items-center gap-1 mb-2">
                        <Layers size={13} aria-hidden="true" />
                        <span>Key Modules &amp; Features</span>
                      </span>
                      <ul className="list-unstyled d-flex flex-column gap-1 mb-0">
                        {project.highlights.map((feature, idx) => (
                          <li className="card-text small d-flex align-items-start gap-2" key={idx}>
                            <span className="bullet-dot" aria-hidden="true" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="mt-auto pt-3 border-top border-subtle-blue">
                    <div className="d-flex flex-wrap gap-2 mb-3">
                      {project.technologies.map((tech) => (
                        <span className="skill-pill skill-pill-sm" key={tech}>
                          {tech}
                        </span>
                      ))}
                    </div>

                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline-accent btn-sm d-inline-flex align-items-center gap-2 px-3 py-2"
                      >
                        <GithubIcon size={16} />
                        <span>View on GitHub</span>
                      </a>
                    ) : (
                      <span className="repo-note small">
                        Repository private / source available upon request
                      </span>
                    )}
                  </div>
                </article>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
