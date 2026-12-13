import { useProgress } from '../hooks/useProgress.jsx'
import { PawIcon } from './icons.jsx'
import { messages } from '../data/messages.js'

/** Indicador discreto: cuántas cositas ha descubierto. */
export default function DiscoveryCounter() {
  const { found, total } = useProgress()
  const pct = Math.round((found.length / total) * 100)
  return (
    <div className="counter" aria-label={`${found.length} de ${total} ${messages.counter.label}`}>
      <PawIcon className="counter__paw" />
      <span className="counter__num">
        {found.length}<small>/{total}</small>
      </span>
      <span className="counter__bar" aria-hidden="true">
        <span style={{ width: `${pct}%` }} />
      </span>
    </div>
  )
}
