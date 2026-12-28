import { useEffect, useState } from 'react'

export function getRoute(hash = window.location.hash) {
  const path = hash.startsWith('#/') ? hash.slice(1) : '/'
  const parts = path.split('/').filter(Boolean)
  if (!parts.length) return { type: 'home' }
  if (parts[0] === 'services') return parts[1] ? { type: 'service', slug: parts[1] } : { type: 'services' }
  if (parts[0] === 'areas') return parts[1] ? { type: 'area', slug: parts[1] } : { type: 'areas' }
  if (['work', 'faq', 'contact'].includes(parts[0])) return { type: parts[0] }
  return { type: 'home' }
}

export function useHashRoute() {
  const [route, setRoute] = useState(() => getRoute())
  useEffect(() => {
    const update = () => {
      setRoute(getRoute())
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    }
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])
  return route
}
