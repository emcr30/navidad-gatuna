import { useEffect } from 'react'
import CatCharacter from './CatCharacter.jsx'
import DiscoveryCounter from './DiscoveryCounter.jsx'
import Snowfall from './Snowfall.jsx'
import NextStopButton from './NextStopButton.jsx'
import { messages } from '../data/messages.js'
import { navigate } from '../hooks/useHashRoute.js'
import { useProgress } from '../hooks/useProgress.jsx'

// Estas paradas ya traen su propio botón final.
const OWN_END_BUTTON = ['inicio', 'tienda', 'bosque', 'correo', 'estacion', 'secreto']

/**
 * Marco común de cada lugar: botón de volver, título, gatito residente
 * y el contenido propio del lugar (children).
 */
export default function PlaceScene({ place, children, hideHero = false, wide = false }) {
  const { discover } = useProgress()

  useEffect(() => {
    discover(`lugar:${place.id}`, `Descubriste: ${place.name}`)
  }, [place.id, place.name, discover])

  return (
    <main className={`scene place ${place.dark ? 'place--dark' : ''}`} style={{ '--tint': place.tint }}>
      <Snowfall count={18} className="snowfall--soft" />
      <header className="topbar">
        <button type="button" className="btn-back" onClick={() => navigate('/pueblo')}>
          <span aria-hidden="true">←</span> {messages.village.backToMap}
        </button>
        <DiscoveryCounter />
      </header>

      <section className={`place__hero ${hideHero ? 'place__hero--small' : ''}`}>
        {!hideHero && <CatCharacter who={place.resident} size={150} className="place__cat" />}
        <h1 className="place__title">
          {place.name}
        </h1>
        {!hideHero && <p className="place__intro">{place.intro}</p>}
      </section>

      <section className={`place__body ${wide ? 'place__body--wide' : ''}`}>{children}</section>

      {!OWN_END_BUTTON.includes(place.id) && <NextStopButton from={place.id} />}
    </main>
  )
}

/** Tarjeta de "aquí irá algo" mientras se construye cada lugar. */
export function ComingSoon({ text }) {
  return (
    <div className="soon">
      <span className="soon__tag">Próximamente</span>
      <p>{text}</p>
    </div>
  )
}
