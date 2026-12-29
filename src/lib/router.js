import { useEffect, useState } from 'react'

export function getRoute(hash = window.location.hash) {
  if (hash && hash.startsWith('#') && !hash.startsWith('#/')) {
    return { type: 'home', section: hash.slice(1) }
  }
  const path = hash.startsWith('#/') ? hash.slice(1) : '/'
  const parts = path.split('/').filter(Boolean)
  if (!parts.length) return { type: 'home' }
  if (parts[0] === 'services') {
    if (parts.length > 2) return { type: 'not-found' }
    return parts[1] ? { type: 'service', slug: parts[1] } : { type: 'services' }
  }
  if (parts[0] === 'areas') {
    if (parts.length > 2) return { type: 'not-found' }
    return parts[1] ? { type: 'area', slug: parts[1] } : { type: 'areas' }
  }
  if (['work', 'faq', 'contact'].includes(parts[0])) {
    return parts.length === 1 ? { type: parts[0] } : { type: 'not-found' }
  }
  return { type: 'not-found' }
}

export function useHashRoute() {
  const [route, setRoute] = useState(() => getRoute())

  useEffect(() => {
    const scrollToTarget = (next) => {
      if (next.section) {
        requestAnimationFrame(() => {
          const el = document.getElementById(next.section)
          if (el) {
            el.scrollIntoView()
          }
        })
        return
      }
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    }

    const update = () => {
      const next = getRoute()
      setRoute(next)
      scrollToTarget(next)
    }

    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])

  return route
}
