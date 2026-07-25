import { useEffect, useState } from 'react'
import { Edit, PlusCircle, Trash2, X } from 'lucide-react'
import { useProjects } from '../../context/ProjectsContext'

const EMPTY_FORM = {
  title: '',
  category: '',
  description: '',
  demoUrl: '',
}

/** Convierte URL absoluta de media a ruta /uploads/... para el backend */
function toStoragePath(url = '') {
  if (!url) return ''
  if (url.startsWith('/uploads/')) return url
  try {
    const parsed = new URL(url, window.location.origin)
    if (parsed.pathname.startsWith('/uploads/')) return parsed.pathname
  } catch {
    /* ignore */
  }
  if (/^https?:\/\//i.test(url)) return url
  return url.startsWith('/') ? url : `/${url}`
}

export default function ProjectsPanel() {
  const { projects, addProject, updateProject, deleteProject } = useProjects()
  const [form, setForm] = useState(EMPTY_FORM)
  const [existingImages, setExistingImages] = useState([])
  const [newFiles, setNewFiles] = useState([])
  const [previews, setPreviews] = useState([])
  const [editingId, setEditingId] = useState(null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const urls = newFiles.map((file) => URL.createObjectURL(file))
    setPreviews(urls)
    return () => urls.forEach((url) => URL.revokeObjectURL(url))
  }, [newFiles])

  const onChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const resetForm = () => {
    setForm(EMPTY_FORM)
    setExistingImages([])
    setNewFiles([])
    setEditingId(null)
  }

  const onFilesChange = (e) => {
    const files = Array.from(e.target.files || [])
    if (!files.length) return
    setNewFiles((prev) => [...prev, ...files].slice(0, 12))
    e.target.value = ''
  }

  const removeNewFile = (index) => {
    setNewFiles((prev) => prev.filter((_, i) => i !== index))
  }

  const removeExistingImage = (index) => {
    setExistingImages((prev) => prev.filter((_, i) => i !== index))
  }

  const buildFormData = () => {
    const data = new FormData()
    data.append('title', form.title)
    data.append('category', form.category)
    data.append('description', form.description)
    data.append('demoUrl', form.demoUrl)
    data.append(
      'existingImages',
      JSON.stringify(existingImages.map(toStoragePath)),
    )
    newFiles.forEach((file) => data.append('images', file))
    return data
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError('')

    if (!existingImages.length && !newFiles.length) {
      setError('Agrega al menos una foto del proyecto.')
      setSaving(false)
      return
    }

    try {
      const data = buildFormData()
      if (editingId) await updateProject(editingId, data)
      else await addProject(data)
      resetForm()
    } catch (err) {
      setError(err.message || 'No se pudo guardar el proyecto')
    } finally {
      setSaving(false)
    }
  }

  const startEdit = (project) => {
    setEditingId(project.id)
    setForm({
      title: project.title,
      category: project.category,
      description: project.description,
      demoUrl: project.demoUrl,
    })
    setExistingImages(project.images?.length ? project.images : [project.imageUrl].filter(Boolean))
    setNewFiles([])
  }

  const handleDelete = async (id) => {
    setError('')
    try {
      await deleteProject(id)
      if (editingId === id) resetForm()
    } catch (err) {
      setError(err.message || 'No se pudo eliminar')
    }
  }

  return (
    <>
      <form className="panel form dashboard-form" onSubmit={onSubmit}>
        <div className="form-head">
          <h2>{editingId ? 'Editar proyecto' : 'Nuevo proyecto'}</h2>
          {editingId && (
            <button type="button" className="btn btn-ghost btn-sm" onClick={resetForm}>
              Cancelar edición
            </button>
          )}
        </div>

        <div className="form-grid">
          <label>
            Título del Proyecto
            <input name="title" value={form.title} onChange={onChange} required />
          </label>
          <label>
            Categoría / Stack
            <input
              name="category"
              value={form.category}
              onChange={onChange}
              required
              placeholder="MERN, React, Node"
            />
          </label>
          <label className="full">
            Descripción Corta / Técnica
            <textarea
              name="description"
              value={form.description}
              onChange={onChange}
              required
              rows={3}
            />
          </label>
          <label className="full">
            Enlace Demo Live
            <input name="demoUrl" value={form.demoUrl} onChange={onChange} required />
          </label>
          <label className="full">
            Fotos del proyecto (puedes subir varias)
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={onFilesChange}
            />
          </label>
        </div>

        {(existingImages.length > 0 || previews.length > 0) && (
          <div className="image-manager">
            {existingImages.map((src, index) => (
              <div key={`existing-${src}-${index}`} className="image-thumb">
                <img src={src} alt="" />
                <button
                  type="button"
                  className="image-thumb-remove"
                  aria-label="Quitar imagen"
                  onClick={() => removeExistingImage(index)}
                >
                  <X size={14} />
                </button>
              </div>
            ))}
            {previews.map((src, index) => (
              <div key={`new-${src}-${index}`} className="image-thumb is-new">
                <img src={src} alt="" />
                <button
                  type="button"
                  className="image-thumb-remove"
                  aria-label="Quitar imagen nueva"
                  onClick={() => removeNewFile(index)}
                >
                  <X size={14} />
                </button>
              </div>
            ))}
          </div>
        )}

        {error && <p className="form-error">{error}</p>}

        <button type="submit" className="btn btn-primary" disabled={saving}>
          <PlusCircle size={16} />
          {saving ? 'Guardando…' : 'Guardar Proyecto'}
        </button>
      </form>

      <div className="panel dashboard-list">
        <h2>Proyectos existentes</h2>
        {projects.length === 0 ? (
          <p className="muted">No hay proyectos. Crea el primero arriba.</p>
        ) : (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Proyecto</th>
                  <th>Fotos</th>
                  <th>Stack</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((project) => (
                  <tr key={project.id}>
                    <td>
                      <div className="table-project">
                        <img src={project.imageUrl} alt="" />
                        <div>
                          <strong>{project.title}</strong>
                          <p>{project.description}</p>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className="pill pill-muted">
                        {project.images?.length || 1} foto
                        {(project.images?.length || 1) === 1 ? '' : 's'}
                      </span>
                    </td>
                    <td>
                      <span className="pill pill-muted">{project.category}</span>
                    </td>
                    <td>
                      <div className="table-actions">
                        <button
                          type="button"
                          className="btn btn-ghost btn-sm"
                          onClick={() => startEdit(project)}
                        >
                          <Edit size={14} />
                          Editar
                        </button>
                        <button
                          type="button"
                          className="btn btn-danger btn-sm"
                          onClick={() => handleDelete(project.id)}
                        >
                          <Trash2 size={14} />
                          Eliminar
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  )
}
