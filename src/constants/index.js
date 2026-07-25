export const EASE = [0.16, 1, 0.3, 1]

export const pageMotion = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: EASE },
}

export const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/sobre-mi', label: 'Sobre mí' },
  { to: '/portafolio', label: 'Portafolio' },
  { to: '/cv', label: 'Mi CV' },
  { to: '/contacto', label: 'Contacto' },
]

export const VIDEO_SRC =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260508_215831_c6a8989c-d716-4d8d-8745-e972a2eec711.mp4'
