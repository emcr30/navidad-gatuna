import { placeById } from '../data/places.js'
import { navigate } from '../hooks/useHashRoute.js'
import { useProgress } from '../hooks/useProgress.jsx'
import { requestWalk } from '../hooks/walkRequest.js'

/**
 * Botón al terminar una parada: vuelve al mapa y Mandarina
 * camina sola hasta la siguiente parada.
 */
export function goToNext(next) {
  if (next) requestWalk(next)
  navigate('/pueblo')
}

export default function NextStopButton({ from, label }) {
  const { isDone, after } = useProgress()
  const next = after(from)
  if (!isDone(from) || !next) return null
  return (
    <div className="next-stop">
      <button type="button" className="btn-primary next-stop__btn" onClick={() => goToNext(next)}>
        {label || 'Seguir a la siguiente parada ♡'}
      </button>
      <span className="next-stop__hint">Siguiente: {placeById[next].name}</span>
    </div>
  )
}
