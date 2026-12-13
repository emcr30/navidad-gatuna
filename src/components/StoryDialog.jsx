import { useState } from 'react'
import { characters } from '../data/characters.js'

/**
 * Historia contada en tarjetitas (como en un videojuego).
 * Cada línea puede traer su imagen. Se toca para pasar a la siguiente.
 * Al terminar muestra el botón final (doneLabel) y llama a onDone.
 */
export default function StoryDialog({ lines, doneLabel, onDone }) {
  const [i, setI] = useState(0)
  const line = lines[i]
  const who = characters[line.who]
  const last = i === lines.length - 1

  return (
    <div className="story">
      {line.effect === 'wind' && (
        <div className="wind" aria-hidden="true">
          {Array.from({ length: 7 }, (_, k) => (
            <span key={k} className="wind__page" style={{ top: `${8 + k * 12}%`, animationDelay: `${k * 0.18}s` }} />
          ))}
        </div>
      )}

      {line.img && <img key={line.img} className="story__img" src={line.img} alt="" />}

      <button type="button" className="dialog" onClick={() => !last && setI(i + 1)} aria-live="polite">
        <span className="dialog__body">
          <span className="dialog__name">{who?.name}</span>
          <span key={i} className="dialog__text">{line.text}</span>
          {!last && <span className="dialog__next">Toca para seguir</span>}
        </span>
      </button>

      <div className="story__dots" aria-hidden="true">
        {lines.map((_, k) => (
          <span key={k} className={k <= i ? 'is-on' : ''} />
        ))}
      </div>

      {last && (
        <button type="button" className="btn-primary story__done" onClick={onDone}>
          {doneLabel}
        </button>
      )}
    </div>
  )
}
