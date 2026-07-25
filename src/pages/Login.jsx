import { useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { motion } from 'motion/react'
import { LogIn } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { pageMotion } from '../constants'

function safeInternalPath(path) {
  if (typeof path !== 'string') return '/admin/dashboard'
  if (!path.startsWith('/') || path.startsWith('//')) return '/admin/dashboard'
  if (path.includes('://')) return '/admin/dashboard'
  return path
}

export default function Login() {
  const { login, isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = safeInternalPath(location.state?.from)

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  if (isAuthenticated) {
    return <Navigate to={from} replace />
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    const result = await login(email, password)
    setLoading(false)

    if (result.ok) {
      navigate(from, { replace: true })
    } else {
      setError(result.error || 'No se pudo iniciar sesión')
    }
  }

  return (
    <motion.section className="page-shell page-center login" {...pageMotion}>
      <form className="panel login-card form" onSubmit={onSubmit}>
        <div className="login-head">
          <span className="icon-btn static" aria-hidden="true">
            <LogIn size={16} />
          </span>
          <h1>Iniciar sesión</h1>
          <p className="muted">Acceso exclusivo al panel administrativo.</p>
        </div>

        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            maxLength={254}
            placeholder="tu@email.com"
            autoComplete="username"
          />
        </label>
        <label>
          Contraseña
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={8}
            maxLength={128}
            placeholder="ingresa tu contraseña"
            autoComplete="current-password"
          />
        </label>

        {error && <p className="form-error">{error}</p>}

        <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
          {loading ? 'Entrando…' : 'Entrar'}
        </button>
      </form>
    </motion.section>
  )
}
