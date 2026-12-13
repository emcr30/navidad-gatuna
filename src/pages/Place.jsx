import { lazy, Suspense, useEffect } from 'react'
import { useProgress } from '../hooks/useProgress.jsx'
import { navigate } from '../hooks/useHashRoute.js'
import { PawIcon } from '../components/icons.jsx'
import { placeById } from '../data/places.js'
import { loaders } from './preload.js'

/**
 * Cada lugar se carga aparte; preload.js los adelanta en segundo plano.
 * Para agregar un lugar nuevo: crea su archivo en pages/places y regístralo en preload.js.
 */
const pages = Object.fromEntries(Object.entries(loaders).map(([id, load]) => [id, lazy(load)]))

export default function Place({ id }) {
  const Page = pages[id]
  const { isUnlocked, blockerOf, say } = useProgress()
  const allowed = !!Page && !!placeById[id] && isUnlocked(id)

  // Si entra con un enlace directo a una parada que aún está cerrada, vuelve al mapa.
  useEffect(() => {
    if (allowed) return
    const b = placeById[id] && blockerOf(id)
    if (b) say(`Primero termina «${b.short}» ♡`)
    navigate('/pueblo')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allowed, id])

  if (!allowed) return null
  return (
    <Suspense fallback={<div className="loading" aria-label="Cargando"><PawIcon /></div>}>
      <Page />
    </Suspense>
  )
}
