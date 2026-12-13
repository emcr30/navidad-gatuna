import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import PlaceScene from '../../components/PlaceScene.jsx'
import { placeById } from '../../data/places.js'
import { stop6, LETTER_PAGE } from '../../data/story.js'
import { characters } from '../../data/characters.js'
import { useProgress } from '../../hooks/useProgress.jsx'

const shuffle = (arr) => {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  // que no quede ninguna pieza ya en su orden original al inicio
  return a.every((v, i) => v === i) ? shuffle(arr) : a
}

/**
 * Parada 6 · El regalo del michito.
 * Rompecabezas de 3 × 4: cada pieza es un recorte real de la imagen.
 * Se arrastra con mouse o con el dedo (Pointer Events).
 */
export default function GreatTree() {
  const place = placeById.arbol
  const { discover, isFound } = useProgress()
  const { cols, rows, puzzle } = stop6
  const total = cols * rows
  const tray = useMemo(() => shuffle([...Array(total).keys()]), [total])
  const [placed, setPlaced] = useState([])
  const [drag, setDrag] = useState(null) // { id, x, y, dx, dy, w, h }
  const [miss, setMiss] = useState(null)
  const boardRef = useRef(null)
  const endRef = useRef(null)
  const done = placed.length === total

  // Estilo de recorte: qué parte de la imagen muestra cada pieza.
  const cut = (id) => ({
    backgroundImage: `url(${puzzle})`,
    backgroundSize: `${cols * 100}% ${rows * 100}%`,
    backgroundPosition: `${((id % cols) / (cols - 1)) * 100}% ${(Math.floor(id / cols) / (rows - 1)) * 100}%`,
  })

  // El arrastre se sigue en toda la ventana (no depende de la pieza), así nunca se queda trabado.
  const dragRef = useRef(null)
  const placedRef = useRef(placed)
  placedRef.current = placed

  const start = (e, id) => {
    if (placedRef.current.includes(id)) return
    e.preventDefault()
    const r = e.currentTarget.getBoundingClientRect()
    const board = boardRef.current.getBoundingClientRect()
    // mientras se arrastra, la pieza toma el tamaño de su casilla
    const w = board.width / cols
    const h = board.height / rows
    const d = { id, x: e.clientX, y: e.clientY, dx: ((e.clientX - r.left) / r.width) * w, dy: ((e.clientY - r.top) / r.height) * h, w, h }
    dragRef.current = d
    setDrag(d)
  }

  useEffect(() => {
    const move = (e) => {
      if (!dragRef.current) return
      e.preventDefault()
      dragRef.current = { ...dragRef.current, x: e.clientX, y: e.clientY }
      setDrag(dragRef.current)
    }
    const end = (e) => {
      const d = dragRef.current
      if (!d) return
      dragRef.current = null
      setDrag(null)
      if (e.type !== 'pointerup') return
      const board = boardRef.current.getBoundingClientRect()
      const cx = e.clientX - d.dx + d.w / 2
      const cy = e.clientY - d.dy + d.h / 2
      const col = Math.floor((cx - board.left) / d.w)
      const row = Math.floor((cy - board.top) / d.h)
      const inside = col >= 0 && col < cols && row >= 0 && row < rows
      if (inside && row * cols + col === d.id) {
        const next = [...placedRef.current, d.id]
        setPlaced(next)
        if (next.length === total) {
          if (!isFound('pagina:puzzle')) discover('pagina:puzzle', '¡Encontraste una página de la carta!')
          setTimeout(() => endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 1400)
        }
      } else if (inside) {
        setMiss(d.id)
        setTimeout(() => setMiss((m) => (m === d.id ? null : m)), 500)
      }
    }
    window.addEventListener('pointermove', move, { passive: false })
    window.addEventListener('pointerup', end)
    window.addEventListener('pointercancel', end)
    window.addEventListener('blur', end)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', end)
      window.removeEventListener('pointercancel', end)
      window.removeEventListener('blur', end)
    }
  }, [cols, rows, total, discover, isFound])

  return (
    <PlaceScene place={place} hideHero>
      <div className="puzzle-intro">
        <img className="puzzle-intro__kitty" src={stop6.kittyImg} alt="Un gatito con piezas de rompecabezas" />
        <p className="memories__bubble">{stop6.kittySays}</p>
        <div className="mandarina-says">
          <img src={characters.caminante.img} alt="" />
          <p>{stop6.mandarinaSays}</p>
        </div>
      </div>

      <div className="puzzle-head">
        <img className="puzzle-head__preview" src={puzzle} alt="Así debe quedar" />
        <div>
          <p className="puzzle-head__count">
            Piezas {placed.length}/{total}
          </p>
          <p className="puzzle-head__hint">{stop6.hint}</p>
        </div>
      </div>

      <div
        ref={boardRef}
        className={`puzzle-board ${done ? 'is-done' : ''}`}
        style={{ '--cols': cols, '--rows': rows, aspectRatio: '16 / 9' }}
      >
        {[...Array(total).keys()].map((id) => (
          <div key={id} className={`puzzle-slot ${placed.includes(id) ? 'is-filled' : ''}`} style={placed.includes(id) ? cut(id) : undefined} />
        ))}
        {done && (
          <div className="puzzle-celebrate" aria-hidden="true">
            {Array.from({ length: 14 }, (_, k) => (
              <span key={k} style={{ left: `${(k * 7.3) % 100}%`, animationDelay: `${(k % 7) * 0.08}s` }}>
                {k % 2 ? '♡' : '✦'}
              </span>
            ))}
          </div>
        )}
      </div>

      {!done && (
        <div className="puzzle-tray" style={{ '--cols': cols }}>
          {tray.map((id) =>
            placed.includes(id) ? (
              <span key={id} className="puzzle-piece is-gone" />
            ) : (
              <button
                key={id}
                type="button"
                className={`puzzle-piece ${drag?.id === id ? 'is-lifted' : ''} ${miss === id ? 'is-miss' : ''}`}
                style={cut(id)}
                onPointerDown={(e) => start(e, id)}
                onDragStart={(e) => e.preventDefault()}
                aria-label={`Pieza ${id + 1}`}
              />
            ),
          )}
        </div>
      )}

      {/* La pieza que se arrastra va directo al <body> para que siga al dedo/mouse exacto */}
      {drag &&
        createPortal(
          <div
            className="puzzle-ghost"
            style={{ ...cut(drag.id), width: drag.w, height: drag.h, left: drag.x - drag.dx, top: drag.y - drag.dy }}
          />,
          document.body,
        )}

      <div ref={endRef}>
        {done && (
          <section className="reveal">
            <div className="kitty-says">
              <img src={stop6.kittyImg} alt="" />
              <p>{stop6.kittyEnd}</p>
            </div>
            <div className="mandarina-says">
              <img src={stop6.mandarinaEnd.img} alt="" />
              <p>{stop6.mandarinaEnd.text}</p>
            </div>
            <img className="reveal__img reveal__img--wide" src={LETTER_PAGE} alt="Página de la carta" />
          </section>
        )}
      </div>
    </PlaceScene>
  )
}
