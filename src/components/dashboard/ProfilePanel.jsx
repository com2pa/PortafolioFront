import { useEffect, useState } from 'react'
import { User } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

export default function ProfilePanel() {
  const { user, updateProfile } = useAuth()
  const [form, setForm] = useState({
    name: '',
    email: '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  })
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    if (user) {
      setForm((prev) => ({
        ...prev,
        name: user.name || '',
        email: user.email || '',
      }))
    }
  }, [user])

  const onChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError('')
    setMessage('')

    if (form.newPassword && form.newPassword !== form.confirmPassword) {
      setError('La confirmación de contraseña no coincide.')
      setSaving(false)
      return
    }

    try {
      await updateProfile({
        name: form.name,
        email: form.email,
        currentPassword: form.currentPassword,
        newPassword: form.newPassword || undefined,
      })
      setForm((prev) => ({
        ...prev,
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
      }))
      setMessage('Perfil actualizado correctamente.')
    } catch (err) {
      setError(err.message || 'No se pudo actualizar el perfil')
    } finally {
      setSaving(false)
    }
  }

  return (
    <form className="panel form dashboard-form" onSubmit={onSubmit}>
      <div className="form-head">
        <h2>
          <User size={18} style={{ marginRight: 8, verticalAlign: 'middle' }} />
          Perfil de usuario
        </h2>
      </div>

      <p className="muted" style={{ marginBottom: 12 }}>
        Actualiza tu nombre, correo o contraseña. Debes confirmar tu contraseña
        actual para guardar cambios.
      </p>

      <div className="form-grid">
        <label>
          Nombre
          <input
            name="name"
            value={form.name}
            onChange={onChange}
            required
            placeholder="Tu nombre"
          />
        </label>
        <label>
          Correo
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={onChange}
            required
            placeholder="tu@email.com"
            autoComplete="username"
          />
        </label>
        <label className="full">
          Contraseña actual
          <input
            type="password"
            name="currentPassword"
            value={form.currentPassword}
            onChange={onChange}
            required
            placeholder="••••••••"
            autoComplete="current-password"
          />
        </label>
        <label>
          Nueva contraseña (opcional)
          <input
            type="password"
            name="newPassword"
            value={form.newPassword}
            onChange={onChange}
            placeholder="Mínimo 6 caracteres"
            autoComplete="new-password"
          />
        </label>
        <label>
          Confirmar nueva contraseña
          <input
            type="password"
            name="confirmPassword"
            value={form.confirmPassword}
            onChange={onChange}
            placeholder="Repite la nueva contraseña"
            autoComplete="new-password"
          />
        </label>
      </div>

      {error && <p className="form-error">{error}</p>}
      {message && <p className="form-success">{message}</p>}

      <button type="submit" className="btn btn-primary" disabled={saving}>
        {saving ? 'Guardando…' : 'Guardar perfil'}
      </button>
    </form>
  )
}
