import { useState } from 'react'
import { motion } from 'motion/react'
import { ExternalLink } from 'lucide-react'
import { useProjects } from '../context/ProjectsContext'
import { EASE, pageMotion } from '../constants'

function ProjectGallery({ images = [], title }) {
  const [active, setActive] = useState(0)
  const list = images.length ? images : []

  if (!list.length) return null

  return (
    <div className="project-gallery">
      <div className="project-media">
        <img src={list[active]} alt={title} loading="lazy" />
      </div>
      {list.length > 1 && (
        <div className="project-thumbs">
          {list.map((src, index) => (
            <button
              key={`${src}-${index}`}
              type="button"
              className={`project-thumb${active === index ? ' is-active' : ''}`}
              onClick={() => setActive(index)}
              aria-label={`Foto ${index + 1}`}
            >
              <img src={src} alt="" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default function Portfolio() {
  const { projects, ready, error } = useProjects()

  return (
    <motion.section className="page-shell portfolio" {...pageMotion}>
      <div className="page-header">
        <span className="pill pill-muted">Proyectos</span>
        <h1>Portafolio</h1>
        <p className="page-lead">
          Selección de trabajos en arquitectura full-stack, automatización y
          sistemas. Sincronizado con MongoDB Atlas.
        </p>
      </div>

      {!ready ? (
        <p className="muted">Cargando proyectos…</p>
      ) : error ? (
        <div className="empty-state panel">
          <p>{error}</p>
        </div>
      ) : projects.length === 0 ? (
        <div className="empty-state panel">
          <p>Aún no hay proyectos publicados.</p>
        </div>
      ) : (
        <div className="project-grid">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              className="project-card"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: index * 0.06, ease: EASE }}
            >
              <ProjectGallery images={project.images} title={project.title} />
              <div className="project-body">
                <div className="project-top">
                  <h2>{project.title}</h2>
                  <span className="pill pill-muted">{project.category}</span>
                </div>
                <p>{project.description}</p>
                <div className="stack-row">
                  {(project.stack || []).map((tag) => (
                    <span key={tag} className="badge">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="project-actions">
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="btn btn-primary btn-sm"
                      onClick={(e) => {
                        try {
                          const u = new URL(project.demoUrl)
                          if (u.protocol !== 'http:' && u.protocol !== 'https:') {
                            e.preventDefault()
                          }
                        } catch {
                          e.preventDefault()
                        }
                      }}
                    >
                      <ExternalLink size={15} />
                      Demo Live
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      )}
    </motion.section>
  )
}
