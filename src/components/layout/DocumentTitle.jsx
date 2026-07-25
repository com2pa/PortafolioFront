import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { DEFAULT_TITLE, PAGE_TITLES } from '../../constants/titles'

export default function DocumentTitle() {
  const { pathname } = useLocation()

  useEffect(() => {
    document.title = PAGE_TITLES[pathname] || DEFAULT_TITLE
  }, [pathname])

  return null
}
