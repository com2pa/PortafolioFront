import { useEffect, useState } from 'react'
import { FileDown } from 'lucide-react'
import { useContent } from '../../context/ContentContext'
import { resolveMediaUrl } from '../../services/api'

export default function CvPanel() {
  const { content, updateContent } = useContent()
  const [form, setForm] = useState({
    title: '',
    lead: '',
    name: '',
    role: '',
    profile: '',
    skillsText: '',
    downloadNote: '',
  })
  const [pdfFile, setPdfFile] = useState(null)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const currentPdfUrl = content?.cv?.pdfUrl
    ? resolveMediaUrl(content.cv.pdfUrl)
    : ''
  const currentPdfName = content?.cv?.pdfName || ''

  useEffect(() => {
    if (content?.cv) {
      setForm({
        title: content.cv.title || '',
        lead: content.cv.lead || '',
        name: content.cv.name || '',
        role: content.cv.role || '',
        profile: content.cv.profile || '',
        skillsText: (content.cv.skills || []).join('\n'),
        downloadNote: content.cv.downloadNote || '',
      })
    }
  }, [content])

  const onChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const onPdfChange = (e) => {
    const file = e.target.files?.[0]
    if (!file) {
      setPdfFile(null)
      return
    }
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      setError('Solo se permite un archivo PDF.')
      e.target.value = ''
      setPdfFile(null)
      return
    }
    setError('')
    setPdfFile(file)
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError('')
    setMessage('')

    try {
      const data = new FormData()
      data.append(
        'cv',
        JSON.stringify({
          title: form.title,
          lead: form.lead,
          name: form.name,
          role: form.role,
          profile: form.profile,
          skills: form.skillsText
            .split('\n')
            .map((s) => s.trim())
            .filter(Boolean),
          downloadNote: form.downloadNote,
        }),
      )
      if (pdfFile) data.append('pdf', pdfFile)

      await updateContent(data)
      setPdfFile(null)
      setMessage('CV actualizado. El PDF ya está disponible para descarga pública.')
    } catch (err) {
      setError(err.message || 'No se pudo guardar')
    } finally {
      setSaving(false)
    }
  }

  return (
    <form className="panel form dashboard-form" onSubmit={onSubmit}>
      <div className="form-head">
        <h2>Editar Mi CV</h2>
      </div>

      <div className="form-grid">
        <label>
          Título de sección
          <input name="title" value={form.title} onChange={onChange} required />
        </label>
        <label>
          Nombre
          <input name="name" value={form.name} onChange={onChange} required />
        </label>
        <label className="full">
          Introducción
          <textarea name="lead" value={form.lead} onChange={onChange} required rows={2} />
        </label>
        <label className="full">
          Rol / Cargo
          <input name="role" value={form.role} onChange={onChange} required />
        </label>
        <label className="full">
          Perfil profesional
          <textarea
            name="profile"
            value={form.profile}
            onChange={onChange}
            required
            rows={4}
          />
        </label>
        <label className="full">
          Competencias (una por línea)
          <textarea
            name="skillsText"
            value={form.skillsText}
            onChange={onChange}
            required
            rows={5}
          />
        </label>
        <label className="full">
          Texto del bloque de descarga
          <textarea
            name="downloadNote"
            value={form.downloadNote}
            onChange={onChange}
            required
            rows={2}
          />
        </label>
        <label className="full">
          Subir CV en PDF
          <input type="file" accept="application/pdf,.pdf" onChange={onPdfChange} />
        </label>
      </div>

      {(currentPdfUrl || pdfFile) && (
        <div className="cv-pdf-status panel nested-panel">
          <p className="muted" style={{ marginBottom: 8 }}>
            {pdfFile
              ? `Nuevo archivo listo para subir: ${pdfFile.name}`
              : `PDF actual: ${currentPdfName || 'CV.pdf'}`}
          </p>
          {currentPdfUrl && !pdfFile && (
            <a
              href={currentPdfUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost btn-sm"
            >
              <FileDown size={14} />
              Ver PDF actual
            </a>
          )}
        </div>
      )}

      {error && <p className="form-error">{error}</p>}
      {message && <p className="form-success">{message}</p>}

      <button type="submit" className="btn btn-primary" disabled={saving}>
        {saving ? 'Guardando…' : 'Guardar CV'}
      </button>
    </form>
  )
}
