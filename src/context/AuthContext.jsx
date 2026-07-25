import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { authApi, setAuthToken } from '../services/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [ready, setReady] = useState(false)

  const clearSession = () => {
    setAuthToken('')
    setUser(null)
  }

  useEffect(() => {
    let cancelled = false

    async function restore() {
      try {
        const data = await authApi.me()
        if (!cancelled) setUser(data.user)
      } catch {
        if (!cancelled) clearSession()
      } finally {
        if (!cancelled) setReady(true)
      }
    }

    restore()
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    const onUnauthorized = () => clearSession()
    window.addEventListener('auth:unauthorized', onUnauthorized)
    return () => window.removeEventListener('auth:unauthorized', onUnauthorized)
  }, [])

  const login = async (email, password) => {
    try {
      const data = await authApi.login(email, password)
      setAuthToken('')
      setUser(data.user)
      return { ok: true }
    } catch (error) {
      return { ok: false, error: error.message || 'Credenciales inválidas' }
    }
  }

  const logout = async () => {
    try {
      await authApi.logout()
    } catch {
      /* ignore */
    } finally {
      clearSession()
    }
  }

  const updateProfile = async (payload) => {
    const data = await authApi.updateProfile(payload)
    setUser(data.user)
    return data.user
  }

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isAdmin: user?.role === 'admin',
      ready,
      login,
      logout,
      updateProfile,
    }),
    [user, ready],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth debe usarse dentro de AuthProvider')
  return ctx
}
