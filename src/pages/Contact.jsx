import { useState } from 'react'
import { motion } from 'motion/react'
import { ExternalLink } from 'lucide-react'
import { useContent } from '../context/ContentContext'
import { contactApi, safeExternalHref } from '../services/api'
import { pageMotion } from '../constants'

export default function Contact() {
  const { content } = useContent()
  const contact = content?.contact

  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
    website: '',
  })
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  const links = [
    {
      label: 'LinkedIn',
      href: safeExternalHref(
        contact?.linkedinUrl || 'https://www.linkedin.com',
      ),
    },
    {
      label: 'YouTube',
      href: safeExternalHref(contact?.youtubeUrl || 'https://www.youtube.com'),
    },
    { label: 'Correo', href: 'mailto:com2pa@gmail.com' },
  ]

  const onChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    setSending(true)
    setError('')
    setSent(false)
    try {
      await contactApi.send(form)
      setSent(true)
      setForm({ name: '', email: '', message: '', website: '' })
    } catch (err) {
      setError(err.message || 'No se pudo enviar el mensaje')
    } finally {
      setSending(false)
    }
  }

  return (
    <motion.section className="page-shell contact" {...pageMotion}>
      <div className="page-header">
        <span className="pill pill-muted">Contacto</span>
        <h1>{contact?.title || 'Hablemos'}</h1>
        <p className="page-lead">
          {contact?.lead ||
            'Escríbeme para colaboraciones, proyectos o consultas técnicas.'}
        </p>
      </div>

      <div className="contact-layout">
        <form className="panel form" onSubmit={onSubmit}>
          <label>
            Nombre
            <input
              name="name"
              value={form.name}
              onChange={onChange}
              required
              maxLength={120}
              placeholder="Tu nombre"
            />
          </label>
          <label>
            Email
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={onChange}
              required
              maxLength={254}
              placeholder="tu@email.com"
            />
          </label>
          <label>
            Mensaje
            <textarea
              name="message"
              value={form.message}
              onChange={onChange}
              required
              maxLength={5000}
              rows={5}
              placeholder="Cuéntame sobre el proyecto…"
            />
          </label>

          <input
            type="text"
            name="website"
            value={form.website}
            onChange={onChange}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: '-10000px',
              width: 1,
              height: 1,
              overflow: 'hidden',
            }}
          />

          {error && <p className="form-error">{error}</p>}
          {sent && (
            <p className="form-success">
              Mensaje enviado. Te responderé pronto a tu correo.
            </p>
          )}

          <button type="submit" className="btn btn-primary" disabled={sending}>
            {sending ? 'Enviando…' : 'Enviar mensaje'}
          </button>
        </form>

        <aside className="panel contact-links">
          <h2>Redes sociales</h2>
          <div className="link-stack">
            {links.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('mailto:') ? undefined : '_blank'}
                rel="noreferrer"
                className="btn btn-ghost"
              >
                <ExternalLink size={15} />
                {label}
              </a>
            ))}
          </div>
        </aside>
      </div>
    </motion.section>
  )
}
