import { useRef, useState } from 'react'
import PlaceScene from '../../components/PlaceScene.jsx'
import { placeById } from '../../data/places.js'
import { stop9, LETTER_PAGE } from '../../data/story.js'
import { goToNext } from '../../components/NextStopButton.jsx'
import { useProgress } from '../../hooks/useProgress.jsx'

/** Parada 9 · Estación de tren: el boleto pendiente y la última página. */
export default function TrainStation() {
  const place = placeById.estacion
  const { discover, isFound } = useProgress()
  const [stage, setStage] = useState('waiting') // waiting | ticket | page
  const ticketRef = useRef(null)
  const pageRef = useRef(null)
  const t = stop9.ticket

  const openTicket = () => {
    if (stage !== 'waiting') return
    setStage('ticket')
    setTimeout(() => ticketRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120)
    setTimeout(() => {
      setStage('page')
      if (!isFound('pagina:estacion')) discover('pagina:estacion', '¡Encontraste la última página de la carta!')
      setTimeout(() => pageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 300)
    }, 4200)
  }

  return (
    <PlaceScene place={place} hideHero wide>
      <section className="station">
        <div className="station__scene" aria-hidden="true">
          <div className="station__roof" />
          <div className="station__sign">ESTACIÓN</div>
          <div className="station__clock">
            <span />
          </div>
          <div className="station__board">
            {stop9.board.map(([train, platform, status]) => (
              <div key={train} className="station__row">
                <span>{train}</span>
                <span>{platform}</span>
                <span className="station__status">{status}</span>
              </div>
            ))}
          </div>
          <span className="station__lamp station__lamp--l" />
          <span className="station__lamp station__lamp--r" />
          <div className="station__platform" />
          <div className="station__rails" />
        </div>

        <img className={`station__cat ${stage === 'page' ? 'is-happy' : ''}`} src={stop9.trainCat} alt="El gatito de la estación" />

        <div className="station__counter">
          <button
            type="button"
            className={`station__ticket ${stage !== 'waiting' ? 'is-taken' : ''}`}
            onClick={openTicket}
            aria-label="Abrir el boleto"
          >
            <img src={stop9.ticketImg} alt="" />
          </button>
        </div>
      </section>

      <div className="station__talk">
        <p className="post__bubble">{stop9.intro}</p>
        {stage === 'waiting' && (
          <div className="kitty-says station__callout">
            <img src={stop9.trainCat} alt="" />
            <p>{stop9.callout}</p>
          </div>
        )}
      </div>

      <div ref={ticketRef}>
        {stage !== 'waiting' && (
          <article className="ticket" aria-label={t.title}>
            <div className="ticket__main">
              <p className="ticket__brand">Christmas Cat Railway</p>
              <h2 className="ticket__title">{t.title}</h2>
              <dl className="ticket__rows">
                {t.rows.map(([k, v]) => (
                  <div key={k} className="ticket__row">
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="ticket__lines">
                {t.lines.map((l) => (
                  <p key={l}>{l}</p>
                ))}
              </div>
            </div>
            <div className="ticket__stub" aria-hidden="true">
              <span className="ticket__stamp">♡</span>
              <span className="ticket__barcode" />
              <span className="ticket__no">N.º 2512</span>
            </div>
          </article>
        )}
      </div>

      <div ref={pageRef}>
        {stage === 'page' && (
          <section className="reveal station__end">
            <div className="kitty-says">
              <img src={stop9.trainCat} alt="" />
              <p>{stop9.happy}</p>
            </div>
            <img className="reveal__img reveal__img--wide station__page" src={LETTER_PAGE} alt="La última página de la carta" />
            <div className="kitty-says station__done">
              <img src={stop9.trainCat} alt="" />
              <p>{stop9.done}</p>
            </div>
            <button type="button" className="btn-primary station__castle" onClick={() => goToNext('secreto')}>
              {stop9.castle}
            </button>
          </section>
        )}
      </div>
    </PlaceScene>
  )
}
