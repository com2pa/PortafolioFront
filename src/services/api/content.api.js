import { api } from './client'

export const contentApi = {
  get: () => api.get('/content/main'),

  update: (payload) => {
    if (typeof FormData !== 'undefined' && payload instanceof FormData) {
      return api.put('/content/main', payload)
    }
    return api.put('/content/main', payload)
  },
}
