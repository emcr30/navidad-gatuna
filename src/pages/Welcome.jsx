import { useState } from 'react'
import Snowfall from '../components/Snowfall.jsx'
import { intro, letter1 } from '../data/story.js'
import { cats } from '../data/assets.js'
import { navigate } from '../hooks/useHashRoute.js'
import { useReducedMotion } from '../hooks/useReducedMotion.js'

/**
 * Escena 1: le llega una carta.
 * arrive → (toca el sobre) → opening → letter → (botón) → leaving → mapa
 */
export default function Welcome() {
  const [stage, setStage] = useState('arrive')
  const reduced = useReducedMotion()

  const open = () => {
    if (stage !== 'arrive') return
    if (reduced) return setStage('letter')
    setStage('opening')
    setTimeout(() => setStage('letter'), 1300)
  }

  const enter = () => {
    if (reduced) return navigate('/pueblo')
    setStage('leaving')
    setTimeout(() => navigate('/pueblo'), 900)
  }

  const showLetter = stage === 'letter' || stage === 'leaving'

  return (
    <main className={`scene welcome is-${stage}`}>
      <Snowfall count={44} />
      <div className="welcome__hills" aria-hidden="true" />

      {!showLetter && (
        <section className="mail">
          <p className="mail__title">{intro.arrived}</p>
          <button type="button" className="envelope-big" onClick={open} aria-label="Abrir la carta">
            <span className="envelope-big__back" />
            <span className="envelope-big__paper" />
            <span className="envelope-big__front" />
            <span className="envelope-big__flap" />
            <span className="envelope-big__seal">♡</span>
          </button>
          <p className="mail__hint">{intro.tapToOpen}</p>
          <img className="mail__cat" src={cats.grisEscribiendo} alt="" width="120" height="120" />
        </section>
      )}

      {showLetter && (
        <section className="letter-wrap">
          {/* Pantallas anchas: tu imagen tal cual */}
          <img className="letter-img" src={letter1.image} alt={`${letter1.greeting} ${letter1.paragraphs.join(' ')}`} />

          {/* Celular: la misma carta armada para que se lea bien */}
          <article className="airmail">
            <div className="airmail__inner">
              <div className="airmail__head">
                <h1 className="airmail__title">
                  {letter1.title.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </h1>
                <img className="airmail__cat" src={letter1.illustration} alt="" />
              </div>
              <p className="airmail__greeting">{letter1.greeting}</p>
              {letter1.paragraphs.map((p, i) => (
                <p key={i} className="airmail__text">{p}</p>
              ))}
            </div>
          </article>

          <button type="button" className="btn-primary letter-btn" onClick={enter} disabled={stage === 'leaving'}>
            {intro.button}
          </button>
        </section>
      )}

      <div className="welcome__whoosh" aria-hidden="true" />
    </main>
  )
}
