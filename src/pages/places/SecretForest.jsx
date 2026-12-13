import { useRef, useState } from 'react'
import PlaceScene from '../../components/PlaceScene.jsx'
import NextStopButton from '../../components/NextStopButton.jsx'
import { PawIcon } from '../../components/icons.jsx'
import { placeById } from '../../data/places.js'
import { stop4, LETTER_PAGE } from '../../data/story.js'
import { useProgress } from '../../hooks/useProgress.jsx'

/** Pinito nevado dibujado con SVG (para tapar un poco a los gatitos). */
function Pine({ x, y, w, front }) {
  return (
    <svg
      className={`forest__pine ${front ? 'is-front' : ''}`}
      viewBox="0 0 60 80"
      style={{ left: `${x}%`, top: `${y}%`, width: `${w}%` }}
      aria-hidden="true"
    >
      <rect x="26" y="62" width="8" height="16" rx="2" fill="#8f6248" />
      <path d="M30 4 L52 40 L8 40Z M30 20 L58 66 L2 66Z" fill="#4f9a78" stroke="#3f8166" strokeWidth="2" strokeLinejoin="round" />
      <path d="M30 4 L38 17 Q30 20 22 17Z M14 40 Q30 46 46 40 M8 64 Q30 70 52 64" stroke="#fff" strokeWidth="5" fill="#fff" strokeLinecap="round" />
    </svg>
  )
}

const PINES = [
  { x: 0, y: 8, w: 22 }, { x: 36, y: 4, w: 20 }, { x: 80, y: 6, w: 22 },
  { x: 42, y: 40, w: 18 }, { x: 2, y: 62, w: 18, front: true }, { x: 88, y: 70, w: 16, front: true },
  { x: 48, y: 78, w: 14, front: true },
]

/** Parada 4 · Bosque nevado: encontrar a los 5 gatitos escondidos. */
export default function SecretForest() {
  const place = placeById.bosque
  const { discover } = useProgress()
  // Cada vez que entra, los gatitos vuelven a esconderse (el progreso sigue guardado).
  const [found, setFound] = useState([])
  const [last, setLast] = useState(null) // índice del último encontrado
  const msgRef = useRef(null)
  const done = found.length === stop4.hiding.length

  const tap = (i) => {
    if (found.includes(i)) return
    const next = [...found, i]
    setFound(next)
    setLast(i)
    if (next.length === stop4.hiding.length) discover('pagina:bosque', '¡Encontraste una página de la carta!')
    setTimeout(() => msgRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60)
  }

  const message = last !== null ? stop4.messages[found.indexOf(last)] : null

  return (
    <PlaceScene place={place}>
      <div className="forest">
        {PINES.filter((p) => !p.front).map((p, i) => (
          <Pine key={`b${i}`} {...p} />
        ))}
        {stop4.decor.map((d) => (
          <img key={d.img} className="forest__item" src={d.img} alt="" style={{ left: `${d.x}%`, top: `${d.y}%`, width: `${d.w}%` }} />
        ))}
        {stop4.hiding.map((h, i) => (
          <button
            key={h.img}
            type="button"
            className={`forest__item forest__cat ${found.includes(i) ? 'is-found' : ''}`}
            style={{ left: `${h.x}%`, top: `${h.y}%`, width: `${h.w}%` }}
            onClick={() => tap(i)}
            aria-label={found.includes(i) ? 'Gatito encontrado' : 'Algo se mueve aquí'}
          >
            <img src={h.img} alt="" />
            {found.includes(i) && (
              <span className="forest__badge">
                <PawIcon />
              </span>
            )}
          </button>
        ))}
        {PINES.filter((p) => p.front).map((p, i) => (
          <Pine key={`f${i}`} {...p} />
        ))}
        <span className="forest__count">
          {found.length}/{stop4.hiding.length}
        </span>
      </div>

      <div ref={msgRef}>
        {message && !done && (
          <section key={last} className="reveal">
            <p className="reveal__text reveal__text--big">«{message}»</p>
          </section>
        )}
        {done && (
          <section className="reveal">
            {message && <p className="reveal__text">«{stop4.messages[stop4.messages.length - 1]}»</p>}
            <div className="mandarina-says">
              <img src={stop4.celebrate.img} alt="" />
              <p>{stop4.celebrate.text}</p>
            </div>
            <img className="reveal__img reveal__img--wide" src={LETTER_PAGE} alt="Página de la carta" />
            <NextStopButton from="bosque" />
          </section>
        )}
      </div>
    </PlaceScene>
  )
}
