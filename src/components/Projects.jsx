import { Link } from 'react-router-dom'
import Reveal from './Reveal'
import { projects } from '../data/content'

export default function Projects() {
  return (
    <section className="section section--inner" id="projets">
      <div className="container projects">
        <Reveal>
          <span className="eyebrow-index">
            {projects.index} — {projects.eyebrow}
          </span>
          <h2 className="section-title">{projects.title}</h2>
          <p className="projects-intro">{projects.intro}</p>
        </Reveal>

        <div className="projects-list">
          {projects.items.map((project, i) => (
            <Reveal key={project.id} delay={i * 0.1}>
              <article className="project-card">
                <div className="project-visual">
                  {project.images?.[0] ? (
                    <img src={project.images[0]} alt={project.title} />
                  ) : (
                    <img
                      className="watermark"
                      src="/assets/emblem.png"
                      alt=""
                      aria-hidden="true"
                    />
                  )}
                  {project.status && (
                    <span className="project-status">{project.status}</span>
                  )}
                </div>
                <div className="project-body">
                  <div className="project-meta">
                    <span className="project-type">{project.type}</span>
                    {project.year && <span className="project-year">{project.year}</span>}
                  </div>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-desc">{project.description}</p>
                  {project.images?.length > 1 && (
                    <div className="project-gallery">
                      {project.images.slice(1).map((src, j) => (
                        <img key={j} src={src} alt="" />
                      ))}
                    </div>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2} className="projects-cta">
          <Link className="btn btn-ghost" to="/contact">
            Proposer un projet →
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
