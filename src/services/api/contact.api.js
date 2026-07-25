import { api } from './client'

export const contactApi = {
  send: (payload) => api.post('/contact', payload),
}
