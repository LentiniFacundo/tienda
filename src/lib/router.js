import { useEffect, useState } from 'react'

// Ruteo por hash (#/producto/mate-imperial) para que funcione en hosting estático como GitHub Pages.
export function parseHash(hash = window.location.hash) {
  const h = hash.replace(/^#/, '') || '/'
  const [pathPart, queryPart = ''] = h.split('?')
  const path = pathPart.startsWith('/') ? pathPart : '/' + pathPart
  return { path, parts: path.split('/').filter(Boolean), query: Object.fromEntries(new URLSearchParams(queryPart)) }
}

export function useRoute() {
  const [route, setRoute] = useState(parseHash())
  useEffect(() => {
    const on = () => { setRoute(parseHash()); }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return route
}

export function go(path, query, { replace = false } = {}) {
  const qs = query ? '?' + new URLSearchParams(Object.entries(query).filter(([, v]) => v !== '' && v != null)).toString() : ''
  const next = '#' + path + (qs === '?' ? '' : qs)
  if (window.location.hash === next) return
  if (replace) {
    history.replaceState(null, '', next)
    window.dispatchEvent(new HashChangeEvent('hashchange'))
  } else window.location.hash = next
}
