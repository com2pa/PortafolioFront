import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import { projectsApi, resolveMediaUrl } from '../services/api'
import { useAuth } from './AuthContext'

const ProjectsContext = createContext(null)

function normalizeProject(project) {
  const rawImages =
    project.images?.length > 0
      ? project.images
      : project.imageUrl
        ? [project.imageUrl]
        : []

  const images = rawImages.map(resolveMediaUrl)

  return {
    id: project._id || project.id,
    title: project.title,
    category: project.category,
    description: project.description,
    images,
    imageUrl: images[0] || '',
    demoUrl: project.demoUrl,
    stack: project.stack || [],
  }
}

export function ProjectsProvider({ children }) {
  const { isAuthenticated } = useAuth()
  const [projects, setProjects] = useState([])
  const [ready, setReady] = useState(false)
  const [error, setError] = useState('')

  const refreshProjects = useCallback(async () => {
    const data = await projectsApi.list()
    setProjects(data.map(normalizeProject))
  }, [])

  useEffect(() => {
    let cancelled = false

    async function load() {
      try {
        const data = await projectsApi.list()
        if (!cancelled) {
          setProjects(data.map(normalizeProject))
          setError('')
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || 'No se pudieron cargar los proyectos')
          setProjects([])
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

  const addProject = async (formData) => {
    if (!isAuthenticated) throw new Error('Sesión requerida')
    const created = await projectsApi.create(formData)
    const normalized = normalizeProject(created)
    setProjects((prev) => [normalized, ...prev])
    return normalized
  }

  const updateProject = async (id, formData) => {
    if (!isAuthenticated) throw new Error('Sesión requerida')
    const updated = await projectsApi.update(id, formData)
    const normalized = normalizeProject(updated)
    setProjects((prev) => prev.map((p) => (p.id === id ? normalized : p)))
    return normalized
  }

  const deleteProject = async (id) => {
    if (!isAuthenticated) throw new Error('Sesión requerida')
    await projectsApi.remove(id)
    setProjects((prev) => prev.filter((p) => p.id !== id))
  }

  const value = useMemo(
    () => ({
      projects,
      ready,
      error,
      refreshProjects,
      addProject,
      updateProject,
      deleteProject,
    }),
    [projects, ready, error, refreshProjects],
  )

  return (
    <ProjectsContext.Provider value={value}>{children}</ProjectsContext.Provider>
  )
}

export function useProjects() {
  const ctx = useContext(ProjectsContext)
  if (!ctx) throw new Error('useProjects debe usarse dentro de ProjectsProvider')
  return ctx
}
