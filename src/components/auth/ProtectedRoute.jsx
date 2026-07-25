import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

export default function ProtectedRoute({ children }) {
  const { isAuthenticated, isAdmin, ready } = useAuth()
  const location = useLocation()

  if (!ready) {
    return (
      <div className="page-shell page-center">
        <p className="muted">Verificando sesión…</p>
      </div>
    )
  }

  if (!isAuthenticated || !isAdmin) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }

  return children
}
