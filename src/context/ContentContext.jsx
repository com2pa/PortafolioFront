import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import { contentApi } from '../services/api'
import { useAuth } from './AuthContext'

const ContentContext = createContext(null)

export function ContentProvider({ children }) {
  const { isAuthenticated } = useAuth()
  const [content, setContent] = useState(null)
  const [ready, setReady] = useState(false)
  const [error, setError] = useState('')

  const refreshContent = useCallback(async () => {
    const data = await contentApi.get()
    setContent(data)
    return data
  }, [])

  useEffect(() => {
    let cancelled = false

    async function load() {
      try {
        const data = await contentApi.get()
        if (!cancelled) {
          setContent(data)
          setError('')
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || 'No se pudo cargar el contenido')
          setContent(null)
        }
      } finally {
        if (!cancelled) setReady(true)
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [])

  const updateContent = async (payload) => {
    if (!isAuthenticated) throw new Error('Sesión requerida')
    const updated = await contentApi.update(payload)
    setContent(updated)
    return updated
  }

  const value = useMemo(
    () => ({
      content,
      ready,
      error,
      refreshContent,
      updateContent,
    }),
    [content, ready, error, refreshContent],
  )

  return (
    <ContentContext.Provider value={value}>{children}</ContentContext.Provider>
  )
}

export function useContent() {
  const ctx = useContext(ContentContext)
  if (!ctx) throw new Error('useContent debe usarse dentro de ContentProvider')
  return ctx
}
