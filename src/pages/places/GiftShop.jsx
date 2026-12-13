import { useRef, useState } from 'react'
import PlaceScene from '../../components/PlaceScene.jsx'
import NextStopButton from '../../components/NextStopButton.jsx'
import { placeById } from '../../data/places.js'
import { stop2 } from '../../data/story.js'
import { useProgress } from '../../hooks/useProgress.jsx'

/**
 * Parada 2 · Tienda de Regalos.
 * Tres regalos que se abren tocándolos. El regalo 2 se lo roba un michito:
 * hay que tocarlo varias veces para atraparlo.
 */
export default function GiftShop() {
  const place = placeById.tienda
  const { discover, isFound } = useProgress()
  const [active, setActive] = useState(null) // regalo abierto
  const [phase, setPhase] = useState('reveal') // reveal | thief | caught
  const [taps, setTaps] = useState(0)
  const [thiefPos, setThiefPos] = useState({ x: 50, y: 40 })
  const panelRef = useRef(null)
  // Regalos abiertos en ESTA visita: al entrar siempre se ven cerraditos, listos para abrir.
  const [openedNow, setOpenedNow] = useState([])
  const allOpened = stop2.gifts.every((g) => openedNow.includes(g.id))

  const open = (gift) => {
    setActive(gift)
    setOpenedNow((o) => (o.includes(gift.id) ? o : [...o, gift.id]))
    setTaps(0)
    setThiefPos({ x: 50, y: 40 })
    if (gift.thief && !isFound(`regalo:${gift.id}`)) {
      setPhase('opening')
      setTimeout(() => setPhase('thief'), 900)
    } else {
      setPhase('reveal')
      discover(`regalo:${gift.id}`)
    }
    setTimeout(() => panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50)
  }

  const tapThief = () => {
    const n = taps + 1
    setTaps(n)
    if (n >= active.taps) {
      setPhase('caught')
      discover(`regalo:${active.id}`, '¡Atrapaste al michito!')
      return
    }
    // salta a otro lugar del recuadro
    setThiefPos({ x: 15 + Math.random() * 70, y: 15 + Math.random() * 55 })
  }

  return (
    <PlaceScene place={place}>
      <div className="shop__shelf">
        {stop2.gifts.map((g, i) => {
          const opened = openedNow.includes(g.id)
          return (
            <button
              key={g.id}
              type="button"
              className={`gift ${opened ? 'is-opened' : ''} ${active?.id === g.id ? 'is-active' : ''}`}
              onClick={() => open(g)}
              aria-label={`Regalo ${i + 1}${opened ? ' (abierto)' : ''}`}
              style={{ animationDelay: `${i * 0.4}s` }}
            >
              <img src={g.box} alt="" />
              <span className="gift__num">{i + 1}</span>
            </button>
          )
        })}
      </div>

      <div ref={panelRef}>
        {active && (
          <section key={active.id + phase} className="reveal">
            {phase === 'opening' && <img className="reveal__box" src={active.box} alt="" />}

            {phase === 'thief' && (
              <>
                <p className="reveal__text">{active.stolen}</p>
                <div className="chase">
                  <button
                    type="button"
                    className="chase__thief"
                    style={{ left: `${thiefPos.x}%`, top: `${thiefPos.y}%` }}
                    onClick={tapThief}
                    aria-label="Atrapar al gato"
                  >
                    <img src={active.thief} alt="" />
                    <img className="chase__loot" src={active.box} alt="" />
                  </button>
                  <span className="chase__count">
                    {taps}/{active.taps}
                  </span>
                </div>
              </>
            )}

            {(phase === 'reveal' || phase === 'caught') && (
              <>
                {phase === 'caught' && <p className="reveal__text">{active.caught}</p>}
                <img
                  className={`reveal__img ${active.wide ? 'reveal__img--wide' : ''}`}
                  src={active.img}
                  alt={active.text}
                  onError={(e) => {
                    e.currentTarget.replaceWith(Object.assign(document.createElement('div'), {
                      className: 'reveal__missing',
                      textContent: 'Aquí irá tu imagen (todavía no está en la carpeta)',
                    }))
                  }}
                />
                <p className="reveal__text reveal__text--big">{active.text}</p>
                {/* El botón para seguir sale solo al terminar: con los 3 regalos abiertos */}
                {allOpened && <NextStopButton from="tienda" />}
              </>
            )}
          </section>
        )}
      </div>
    </PlaceScene>
  )
}
