import { useEffect, useState } from 'react'
import { useContent } from '../../context/ContentContext'

export default function ContactPanel() {
  const { content, updateContent } = useContent()
  const [form, setForm] = useState({
    title: '',
    lead: '',
    linkedinUrl: '',
    youtubeUrl: '',
  })
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    if (content?.contact) {
      setForm({
        title: content.contact.title || '',
        lead: content.contact.lead || '',
        linkedinUrl: content.contact.linkedinUrl || '',
        youtubeUrl: content.contact.youtubeUrl || '',
      })
    }
  }, [content])

  const onChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError('')
    setMessage('')
    try {
      await updateContent({ contact: form })
      setMessage('Contacto y redes sociales actualizados.')
    } catch (err) {
      setError(err.message || 'No se pudo guardar')
    } finally {
      setSaving(false)
    }
  }

  return (
    <form className="panel form dashboard-form" onSubmit={onSubmit}>
      <div className="form-head">
        <h2>Contacto &amp; Redes</h2>
      </div>

      <p className="muted" style={{ marginBottom: 12 }}>
        Los mensajes del formulario llegan a{' '}
        <strong>com2pa@gmail.com</strong> y{' '}
        <strong>vegascoom2pa@gmail.com</strong>.
      </p>

      <div className="form-grid">
        <label className="full">
          Título
          <input name="title" value={form.title} onChange={onChange} required />
        </label>
        <label className="full">
          Introducción
          <textarea name="lead" value={form.lead} onChange={onChange} required rows={3} />
        </label>
        <label>
          LinkedIn
          <input
            name="linkedinUrl"
            value={form.linkedinUrl}
            onChange={onChange}
            required
            placeholder="https://www.linkedin.com/in/..."
          />
        </label>
        <label>
          YouTube
          <input
            name="youtubeUrl"
            value={form.youtubeUrl}
            onChange={onChange}
            required
            placeholder="https://www.youtube.com/@..."
          />
        </label>
      </div>

      {error && <p className="form-error">{error}</p>}
      {message && <p className="form-success">{message}</p>}

      <button type="submit" className="btn btn-primary" disabled={saving}>
        {saving ? 'Guardando…' : 'Guardar Contacto & Redes'}
      </button>
    </form>
  )
}
