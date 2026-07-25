import { useEffect, useState } from 'react'
import { PlusCircle, Trash2 } from 'lucide-react'
import { useContent } from '../../context/ContentContext'

export default function AboutPanel() {
  const { content, updateContent } = useContent()
  const [form, setForm] = useState({ title: '', lead: '', cards: [] })
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    if (content?.about) {
      setForm({
        title: content.about.title || '',
        lead: content.about.lead || '',
        cards: (content.about.cards || []).map((c) => ({
          title: c.title || '',
          body: c.body || '',
        })),
      })
    }
  }, [content])

  const onChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const onCardChange = (index, field, value) => {
    setForm((prev) => ({
      ...prev,
      cards: prev.cards.map((card, i) =>
        i === index ? { ...card, [field]: value } : card,
      ),
    }))
  }

  const addCard = () => {
    setForm((prev) => ({
      ...prev,
      cards: [...prev.cards, { title: '', body: '' }],
    }))
  }

  const removeCard = (index) => {
    setForm((prev) => ({
      ...prev,
      cards: prev.cards.filter((_, i) => i !== index),
    }))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError('')
    setMessage('')
    try {
      await updateContent({ about: form })
      setMessage('Sección “Sobre mí” actualizada. Ya se ve en la vista pública.')
    } catch (err) {
      setError(err.message || 'No se pudo guardar')
    } finally {
      setSaving(false)
    }
  }

  return (
    <form className="panel form dashboard-form" onSubmit={onSubmit}>
      <div className="form-head">
        <h2>Editar Sobre mí</h2>
      </div>

      <div className="form-grid">
        <label className="full">
          Título
          <input name="title" value={form.title} onChange={onChange} required />
        </label>
        <label className="full">
          Introducción
          <textarea
            name="lead"
            value={form.lead}
            onChange={onChange}
            required
            rows={3}
          />
        </label>
      </div>

      <div className="form-head" style={{ marginTop: 8 }}>
        <h2>Tarjetas</h2>
        <button type="button" className="btn btn-ghost btn-sm" onClick={addCard}>
          <PlusCircle size={14} />
          Agregar tarjeta
        </button>
      </div>

      {form.cards.map((card, index) => (
        <div key={index} className="panel nested-panel">
          <div className="form-head">
            <strong>Tarjeta {index + 1}</strong>
            <button
              type="button"
              className="btn btn-danger btn-sm"
              onClick={() => removeCard(index)}
            >
              <Trash2 size={14} />
              Quitar
            </button>
          </div>
          <div className="form-grid">
            <label className="full">
              Título
              <input
                value={card.title}
                onChange={(e) => onCardChange(index, 'title', e.target.value)}
                required
              />
            </label>
            <label className="full">
              Contenido
              <textarea
                value={card.body}
                onChange={(e) => onCardChange(index, 'body', e.target.value)}
                required
                rows={3}
              />
            </label>
          </div>
        </div>
      ))}

      {error && <p className="form-error">{error}</p>}
      {message && <p className="form-success">{message}</p>}

      <button type="submit" className="btn btn-primary" disabled={saving}>
        {saving ? 'Guardando…' : 'Guardar Sobre mí'}
      </button>
    </form>
  )
}
