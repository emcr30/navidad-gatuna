import { useRef, useState } from 'react'
import PlaceScene from '../../components/PlaceScene.jsx'
import { placeById } from '../../data/places.js'
import { stop7, LETTER_PAGE } from '../../data/story.js'
import { characters } from '../../data/characters.js'
import { useProgress } from '../../hooks/useProgress.jsx'

/** Parada 7 · El jardín de los girasoles: siete flores con un secreto cada una. */
export default function WinterGarden() {
  const place = placeById.jardin
  const { discover, isFound } = useProgress()
  const [open, setOpen] = useState([])
  const [current, setCurrent] = useState(null)
  const panelRef = useRef(null)
  const endRef = useRef(null)
  const total = stop7.flowers.length
  const done = open.length === total

  const tap = (i) => {
    setCurrent(i)
    if (!open.includes(i)) {
      const next = [...open, i]
      setOpen(next)
      if (next.length === total) {
        if (!isFound('pagina:jardin')) discover('pagina:jardin', '¡Encontraste una página de la carta!')
        setTimeout(() => endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 1200)
        return
      }
    }
    setTimeout(() => panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 80)
  }

  const f = current !== null ? stop7.flowers[current] : null

  return (
    <PlaceScene place={place} hideHero>
      <div className="garden-intro">
        <img className="garden-intro__cat" src={stop7.gardenCat} alt="Un gatito junto a un girasol" />
        <div className="mandarina-says">
          <img src={characters.caminante.img} alt="" />
          <p>{stop7.intro}</p>
        </div>
      </div>

      <div className="garden-progress" aria-label={`Secretos ${open.length} de ${total}`}>
        <span className="garden-progress__text">
          Secretos {open.length}/{total}
        </span>
        <span className="garden-progress__dots">
          {stop7.flowers.map((_, i) => (
            <span key={i} className={open.includes(i) ? 'is-on' : ''} />
          ))}
        </span>
      </div>
      <p className="shop__hint">{stop7.hint}</p>

      <div className="garden">
        {stop7.decor.map((src, i) => (
          <img key={src} className={`garden__deco garden__deco--${i}`} src={src} alt="" />
        ))}
        {stop7.flowers.map((fl, i) => {
          const isOpen = open.includes(i)
          return (
            <button
              key={fl.flower}
              type="button"
              className={`sunflower ${fl.big ? 'sunflower--big' : ''} ${isOpen ? 'is-open' : ''} ${current === i ? 'is-current' : ''}`}
              onClick={() => tap(i)}
              aria-label={isOpen ? fl.name : `Girasol ${i + 1}`}
              style={{ animationDelay: `${i * 0.3}s` }}
            >
              <img className="sunflower__flower" src={fl.flower} alt="" />
              {isOpen && <img className="sunflower__secret" src={fl.secret} alt="" />}
            </button>
          )
        })}
      </div>

      <div ref={panelRef}>
        {f && (
          <section key={current} className="reveal secret-card">
            <img className="secret-card__img" src={f.secret} alt="" />
            <p className="song__album">{f.name}</p>
            <p className="reveal__text reveal__text--big">«{f.text}»</p>
          </section>
        )}
      </div>

      <div ref={endRef}>
        {done && (
          <section className="reveal">
            <div className="mandarina-says">
              <img src="/images/paradas/parada01-a.webp" alt="" />
              <p>{stop7.ending}</p>
            </div>
            <img className="reveal__img reveal__img--wide" src={LETTER_PAGE} alt="Página de la carta" />
          </section>
        )}
      </div>
    </PlaceScene>
  )
}
