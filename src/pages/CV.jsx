import { motion } from 'motion/react'
import { FileDown } from 'lucide-react'
import { useContent } from '../context/ContentContext'
import { resolveMediaUrl } from '../services/api'
import { pageMotion } from '../constants'

async function downloadPdf(url, filename) {
  const response = await fetch(url)
  if (!response.ok) throw new Error('No se pudo descargar el PDF')
  const blob = await response.blob()
  const objectUrl = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = objectUrl
  a.download = filename || 'CV.pdf'
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(objectUrl)
}

export default function CV() {
  const { content, ready, error } = useContent()
  const cv = content?.cv
  const pdfUrl = cv?.pdfUrl ? resolveMediaUrl(cv.pdfUrl) : ''

  const handleDownload = async () => {
    if (!pdfUrl) return
    try {
      await downloadPdf(
        pdfUrl,
        cv.pdfName || `${(cv.name || 'CV').replace(/\s+/g, '_')}_CV.pdf`,
      )
    } catch {
      window.open(pdfUrl, '_blank', 'noopener,noreferrer')
    }
  }

  return (
    <motion.section className="page-shell cv" {...pageMotion}>
      <div className="page-header">
        <span className="pill pill-muted">Curriculum</span>
        <h1>{cv?.title || 'Mi CV'}</h1>
        {!ready ? (
          <p className="page-lead muted">Cargando…</p>
        ) : error ? (
          <p className="page-lead form-error">{error}</p>
        ) : (
          <p className="page-lead">{cv?.lead}</p>
        )}
      </div>

      {ready && !error && cv && (
        <div className="cv-layout">
          <article className="panel cv-preview">
            <h2>{cv.name}</h2>
            <p className="muted">{cv.role}</p>
            <hr className="divider" />
            <h3>Perfil</h3>
            <p>{cv.profile}</p>
            <h3>Competencias clave</h3>
            <ul className="cv-list">
              {(cv.skills || []).map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </article>

          <aside className="panel cv-aside">
            <h2>Descarga</h2>
            <p>{cv.downloadNote}</p>
            {pdfUrl ? (
              <button type="button" className="btn btn-primary" onClick={handleDownload}>
                <FileDown size={16} />
                Descargar CV (PDF)
              </button>
            ) : (
              <p className="muted" style={{ marginTop: 12 }}>
                Aún no hay un PDF cargado. Súbelo desde el panel admin.
              </p>
            )}
            {cv.pdfName && pdfUrl && (
              <p className="muted" style={{ marginTop: 10, fontSize: 12 }}>
                Archivo: {cv.pdfName}
              </p>
            )}
          </aside>
        </div>
      )}
    </motion.section>
  )
}
