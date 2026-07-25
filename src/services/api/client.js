import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || '/api'
export const SERVER_URL = API_URL.replace(/\/api\/?$/, '')

/** @deprecated Ya no se usa localStorage para el token (cookie httpOnly). */
export const AUTH_TOKEN_KEY = 'mv_auth_token'

export function resolveMediaUrl(url = '') {
  if (!url) return ''
  if (/^https?:\/\//i.test(url)) return url
  const path = url.startsWith('/') ? url : `/${url}`
  // Mismo origen (VITE_API_URL=/api): rutas relativas
  if (!SERVER_URL) return path
  return `${SERVER_URL}${path}`
}

export function isSafeHttpUrl(url = '') {
  try {
    const parsed = new URL(url)
    return parsed.protocol === 'http:' || parsed.protocol === 'https:'
  } catch {
    return false
  }
}

export function safeExternalHref(url = '', fallback = '#') {
  return isSafeHttpUrl(url) ? url : fallback
}

/** Cliente Axios hacia el backend (cookies httpOnly). */
export const api = axios.create({
  baseURL: API_URL,
  timeout: 20000,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use((config) => {
  if (typeof FormData !== 'undefined' && config.data instanceof FormData) {
    delete config.headers['Content-Type']
  }
  return config
})

api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const status = error.response?.status
    const reqUrl = String(error.config?.url || '')
    const isAuthProbe =
      reqUrl.includes('/auth/me') || reqUrl.includes('/auth/login')
    if (
      status === 401 &&
      !isAuthProbe &&
      typeof window !== 'undefined'
    ) {
      window.dispatchEvent(new CustomEvent('auth:unauthorized'))
    }

    const message =
      error.response?.data?.message ||
      error.message ||
      'Error en la solicitud'
    return Promise.reject(new Error(message))
  },
)

/** Compat: limpia restos de tokens antiguos en localStorage. */
export function setAuthToken(_token) {
  try {
    localStorage.removeItem(AUTH_TOKEN_KEY)
  } catch {
    /* ignore */
  }
}

export function getAuthToken() {
  return ''
}
