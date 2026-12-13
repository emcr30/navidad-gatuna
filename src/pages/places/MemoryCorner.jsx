import { useRef, useState } from 'react'
import PlaceScene from '../../components/PlaceScene.jsx'
import { placeById } from '../../data/places.js'
import { stop5, LETTER_PAGE } from '../../data/story.js'
import { useProgress } from '../../hooks/useProgress.jsx'

/** Parada 5 · Una cajita de recuerdos: seis Polaroids que se voltean. */
export default function MemoryCorner() {
  const place = placeById.album
  const { discover, isFound } = useProgress()
  // Cada vez que entra, todas empiezan mostrando la frase (no se guarda).
  const [seen, setSeen] = useState([]) // fotos que ya vio al menos una vez
  const [flipped, setFlipped] = useState([]) // fotos mostrando la imagen ahora
  const [righted, setRighted] = useState([]) // la Polaroid de cabeza ya enderezada
  const endRef = useRef(null)
  const done = seen.length === stop5.photos.length

  const tap = (i, p) => {
    // La que está de cabeza: el primer toque solo la endereza para leer la frase.
    if (p.upsideDown && !righted.includes(i)) return setRighted([...righted, i])
    setFlipped((f) => (f.includes(i) ? f.filter((k) => k !== i) : [...f, i]))
    if (seen.includes(i)) return
    const next = [...seen, i]
    setSeen(next)
    if (next.length === stop5.photos.length) {
      if (!isFound('pagina:album')) discover('pagina:album', '¡Encontraste una página de la carta!')
      setTimeout(() => endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 1000)
    }
  }

  return (
    <PlaceScene place={place} hideHero wide>
      <div className="memories__intro">
        <img className="memories__box" src={stop5.boxImg} alt="Mandarina con una cajita de fotos" />
        <p className="memories__bubble">{stop5.intro}</p>
      </div>

      <div className="album">
        {stop5.decor.map((src, i) => (
          <img key={src} className={`album__cat album__cat--${i}`} src={src} alt="" />
        ))}
        {stop5.photos.map((p, i) => {
          const open = flipped.includes(i)
          const upside = p.upsideDown && !righted.includes(i)
          return (
            <div key={p.src} className="memory">
            <button
              type="button"
              className={`polaroid ${open ? 'is-open' : ''} ${upside ? 'is-upside' : ''}`}
              style={{ '--tilt': `${[-4, 3, -2, 4, -3, 2][i % 6]}deg`}}
              onClick={() => tap(i, p)}
              aria-label={open ? p.title : p.dedication}
            >
              <span className="polaroid__inner">
                {/* Adelante: la frase */}
                <span className="polaroid__face polaroid__face--front">
                  <span className="polaroid__back">
                    <span className="polaroid__back-title">{p.title}</span>
                    <span className="polaroid__back-text">«{p.dedication}»</span>
                    <span className="polaroid__back-hint">{upside ? 'Toca para darle la vuelta' : stop5.cover}</span>
                  </span>
                </span>
                {/* Cara con la foto */}
                <span className="polaroid__face polaroid__face--back">
                  <img className="polaroid__frame" src={stop5.frame} alt="" />
                  <img className="polaroid__window polaroid__photo" src={p.src} alt={p.title} loading="lazy" />
                  <img className="polaroid__frame polaroid__frame--top" src={stop5.frameTop} alt="" />
                  <span className="polaroid__strip">
                    <strong>{p.title}</strong>
                  </span>
                </span>
              </span>
            </button>
            </div>
          )
        })}
      </div>

      <div ref={endRef}>
        {done && (
          <section className="reveal memories__end">
            <div className="mandarina-says">
              <img src={stop5.ending.img} alt="" />
              <p>{stop5.ending.text}</p>
            </div>
            <img className="reveal__img reveal__img--wide" src={LETTER_PAGE} alt="Página de la carta" />
          </section>
        )}
      </div>
    </PlaceScene>
  )
}
