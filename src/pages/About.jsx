import { motion } from 'motion/react'
import { User } from 'lucide-react'
import { useContent } from '../context/ContentContext'
import { pageMotion } from '../constants'

export default function About() {
  const { content, ready, error } = useContent()
  const about = content?.about

  return (
    <motion.section className="page-shell about" {...pageMotion}>
      <div className="page-header">
        <span className="pill pill-muted">
          <User size={14} /> Perfil
        </span>
        <h1>{about?.title || 'Sobre mí'}</h1>
        {!ready ? (
          <p className="page-lead muted">Cargando…</p>
        ) : error ? (
          <p className="page-lead form-error">{error}</p>
        ) : (
          <p className="page-lead">{about?.lead}</p>
        )}
      </div>

      {ready && !error && (
        <div className="about-grid">
          {(about?.cards || []).map((card) => (
            <article key={card.title} className="panel">
              <h2>{card.title}</h2>
              <p>{card.body}</p>
            </article>
          ))}
        </div>
      )}
    </motion.section>
  )
}
