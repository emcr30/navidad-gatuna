import { useRef, useState } from 'react'
import PlaceScene from '../../components/PlaceScene.jsx'
import { placeById } from '../../data/places.js'
import { stop8, LETTER_PAGE } from '../../data/story.js'
import { goToNext } from '../../components/NextStopButton.jsx'
import { useProgress } from '../../hooks/useProgress.jsx'

/** Parada 8 · Oficina de Correos: tres sobres sobre la mesa; el tercero trae la página. */
export default function PostOffice() {
  const place = placeById.correo
  const { discover, isFound } = useProgress()
  const [opened, setOpened] = useState([])
  const [current, setCurrent] = useState(null)
  const letterRef = useRef(null)
  const endRef = useRef(null)
  const total = stop8.envelopes.length
  const done = opened.length === total

  const open = (i) => {
    setCurrent(i)
    const env = stop8.envelopes[i]
    if (!opened.includes(i)) {
      const next = [...opened, i]
      setOpened(next)
      if (env.page && !isFound('pagina:correo')) {
        setTimeout(() => discover('pagina:correo', '¡Encontraste una página de la carta!'), 900)
      }
      if (next.length === total) {
        setTimeout(() => endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 1800)
      }
    }
    setTimeout(() => letterRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 650)
  }

  const env = current !== null ? stop8.envelopes[current] : null

  return (
    <PlaceScene place={place} hideHero wide>
      <section className="post">
        {/* La oficina */}
        <div className="post__office" aria-hidden="true">
          <div className="post__roof" />
          <div className="post__sign">CORREOS</div>
          <div className="post__lights">
            {Array.from({ length: 9 }, (_, k) => (
              <span key={k} style={{ animationDelay: `${(k * 0.27) % 1.5}s` }} />
            ))}
          </div>
          <div className="post__wall">
            <span className="post__window" />
            <span className="post__door">
              <span className="post__wreath" />
            </span>
            <span className="post__window" />
          </div>
          <div className="post__mailbox">
            <span />
          </div>
          <div className="post__snow" />
        </div>

        <img className={`post__cat ${done ? 'is-delivering' : ''}`} src={stop8.mailCat} alt="El gatito cartero" />

        <p className="post__bubble">{stop8.intro}</p>
      </section>

      <div className="post__status">
        <span className="garden-progress__text">
          Sobres descubiertos: {opened.length}/{total}
        </span>
        <span className="post__hint">{stop8.hint}</span>
      </div>

      {/* La mesa con los sobres */}
      <div className="post__table">
        {stop8.envelopes.map((e, i) => {
          const isOpen = opened.includes(i)
          return (
            <button
              key={e.label}
              type="button"
              className={`mail-env mail-env--${e.color} ${isOpen ? 'is-open' : ''} ${current === i ? 'is-current' : ''}`}
              onClick={() => open(i)}
              aria-label={`Sobre ${i + 1}: ${e.label}${isOpen ? ' (abierto)' : ''}`}
              style={{ animationDelay: `${i * 0.35}s` }}
            >
              <span className="mail-env__body">
                <span className="mail-env__paper" />
                <span className="mail-env__front" />
                <span className="mail-env__flap" />
                <span className="mail-env__seal">♡</span>
                <span className="mail-env__stamp">{i + 1}</span>
              </span>
              <span className="mail-env__label">{e.label}</span>
            </button>
          )
        })}
      </div>

      <div ref={letterRef}>
        {env && (
          <article key={current} className="post-letter">
            <p className="post-letter__label">{env.label}</p>
            <p className="post-letter__text">«{env.text}»</p>
            {env.page && (
              <div className="post-letter__surprise">
                <p className="post-letter__label">¡Sorpresa! Dentro del sobre había…</p>
                <img className="reveal__img reveal__img--wide" src={LETTER_PAGE} alt="Página de la carta" />
              </div>
            )}
          </article>
        )}
      </div>

      <div ref={endRef}>
        {done && (
          <section className="post-end">
            <div className="kitty-says">
              <img src={stop8.mailCat} alt="" />
              <p>{stop8.delivered}</p>
            </div>
            <div className="kitty-says kitty-says--late">
              <img src={stop8.mailCat} alt="" />
              <p>{stop8.reaction}</p>
            </div>
            <button type="button" className="btn-primary post-end__next" onClick={() => goToNext('estacion')}>
              {stop8.next}
            </button>
          </section>
        )}
      </div>
    </PlaceScene>
  )
}
