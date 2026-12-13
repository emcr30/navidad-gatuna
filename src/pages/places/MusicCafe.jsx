import { useRef, useState } from 'react'
import PlaceScene from '../../components/PlaceScene.jsx'
import { placeById } from '../../data/places.js'
import { stop3, LETTER_PAGE } from '../../data/story.js'
import { characters } from '../../data/characters.js'
import { useProgress } from '../../hooks/useProgress.jsx'

/**
 * Parada 3 · Cafetería rocola.
 * Cuatro discos. Slide Away esconde un sobre con la siguiente página.
 */
export default function MusicCafe() {
  const place = placeById.cafe
  const { discover } = useProgress()
  const [disc, setDisc] = useState(null)
  const [envelope, setEnvelope] = useState('hidden') // hidden | appearing | open
  const cardRef = useRef(null)

  const pick = (d) => {
    setDisc(d)
    if (d.secret) {
      setEnvelope('appearing')
      setTimeout(() => {
        setEnvelope('open')
        discover('pagina:cafe', '¡Encontraste una página de la carta!')
      }, 1200)
    } else {
      setEnvelope('hidden')
    }
    setTimeout(() => cardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60)
  }

  return (
    <PlaceScene place={place}>
      <div className="jukebox">
        <img className="jukebox__img" src={stop3.jukebox} alt="Rocola" />
        <p className="jukebox__note">{stop3.sideNote}</p>
        {stop3.decor.map((src, i) => (
          <img key={src} className={`jukebox__cat jukebox__cat--${i}`} src={src} alt="" style={{ animationDelay: `${i * 0.35}s` }} />
        ))}
      </div>

      <p className="shop__hint">{stop3.pick}</p>
      <div className="discs">
        {stop3.discs.map((d) => (
          <button
            key={d.id}
            type="button"
            className={`disc ${disc?.id === d.id ? 'is-active' : ''}`}
            onClick={() => pick(d)}
            aria-label={`${d.album}: ${d.song}, ${d.artist}`}
          >
            <img src={d.cover} alt="" />
          </button>
        ))}
      </div>

      <div ref={cardRef}>
        {disc && (
          <section key={disc.id} className="reveal song">
            <img className="song__cover" src={disc.cover} alt="" />
            <p className="song__album">{disc.album}</p>
            <h2 className="song__title">{disc.song}</h2>
            <p className="song__artist">{disc.artist}</p>
            <div className="song__note">
              <p className="song__dedication">{stop3.dedication}</p>
              {disc.lyric && <blockquote className="song__lyric">«{disc.lyric}»</blockquote>}
            </div>
            <a className="listen" href={disc.youtube} target="_blank" rel="noopener noreferrer">
              <img src={stop3.listenCat} alt="" />
              <span>{stop3.listen}</span>
            </a>

            {disc.secret && envelope !== 'hidden' && (
              <div className={`secret-envelope is-${envelope}`}>
                {envelope === 'appearing' ? (
                  <span className="mini-envelope" aria-hidden="true">
                    <span className="mini-envelope__seal">♡</span>
                  </span>
                ) : (
                  <>
                    <div className="mandarina-says">
                      <img src={characters.caminante.img} alt="" />
                      <p>{stop3.secretMessage}</p>
                    </div>
                    <img className="reveal__img reveal__img--wide" src={LETTER_PAGE} alt="Página de la carta" />
                  </>
                )}
              </div>
            )}
          </section>
        )}
      </div>
    </PlaceScene>
  )
}
