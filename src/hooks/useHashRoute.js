import { useEffect, useState } from 'react'

/**
 * Router mínimo con el "#" de la URL (sin dependencias).
 * Así funciona el botón "atrás" del celular y no hace falta configurar Netlify.
 *   #/            → bienvenida
 *   #/pueblo      → mapa
 *   #/lugar/<id>  → un lugar del pueblo
 */
function parse(hash) {
  const parts = hash.replace(/^#\/?/, '').split('/').filter(Boolean)
  if (parts[0] === 'pueblo') return { name: 'village' }
  if (parts[0] === 'lugar' && parts[1]) return { name: 'place', id: parts[1] }
  return { name: 'welcome' }
}

let previous = null
/** La pantalla anterior (para saber si volvió de un lugar). */
export const previousRoute = () => previous

export function navigate(path) {
  window.location.hash = path
}

export function useHashRoute() {
  const [route, setRoute] = useState(() => parse(window.location.hash))
  useEffect(() => {
    const onChange = () => {
      setRoute((old) => {
        previous = old
        return parse(window.location.hash)
      })
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return route
}
