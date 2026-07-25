import { api } from './client'

export const projectsApi = {
  list: () => api.get('/projects'),

  create: (formData) => api.post('/projects', formData),

  update: (id, formData) => api.put(`/projects/${id}`, formData),

  remove: (id) => api.delete(`/projects/${id}`),
}
