import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ExternalLink, X, ZoomIn } from 'lucide-react'
import { useProjects } from '../context/ProjectsContext'
import { EASE, pageMotion } from '../constants'

function ImageLightbox({ src, title, onClose }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [onClose])

  return (
    <motion.div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={title || 'Vista ampliada'}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25, ease: EASE }}
      onClick={onClose}
    >
      <button
        type="button"
        className="lightbox-close"
        aria-label="Cerrar"
        onClick={onClose}
      >
        <X size={20} />
      </button>
      <motion.img
        src={src}
        alt={title || ''}
        className="lightbox-image"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.3, ease: EASE }}
        onClick={(e) => e.stopPropagation()}
      />
    </motion.div>
  )
}

function ProjectGallery({ images = [], title }) {
  const [active, setActive] = useState(0)
  const [zoomOpen, setZoomOpen] = useState(false)
  const list = images.length ? images : []

  if (!list.length) return null

  const current = list[active]

  return (
    <div className="project-gallery">
      <button
        type="button"
        className="project-media project-media-zoom"
        onClick={() => setZoomOpen(true)}
        aria-label={`Ampliar foto de ${title}`}
      >
        <img src={current} alt={title} loading="lazy" />
        <span className="project-zoom-hint" aria-hidden="true">
          <ZoomIn size={16} />
        </span>
      </button>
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

      <AnimatePresence>
        {zoomOpen && (
          <ImageLightbox
            src={current}
            title={title}
            onClose={() => setZoomOpen(false)}
          />
        )}
      </AnimatePresence>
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
