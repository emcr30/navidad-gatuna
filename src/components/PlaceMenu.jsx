import { useEffect } from 'react'
import { LockIcon, PawIcon } from './icons.jsx'
import { characters } from '../data/characters.js'
import { places } from '../data/places.js'
import { messages } from '../data/messages.js'
import { useProgress } from '../hooks/useProgress.jsx'

/** Menú alternativo (útil en celular): lista simple de lugares. */
export default function PlaceMenu({ open, onClose, onPick, secretUnlocked }) {
  const { isFound } = useProgress()

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  return (
    <div className={`sheet ${open ? 'is-open' : ''}`} aria-hidden={!open}>
      <button type="button" className="sheet__scrim" onClick={onClose} tabIndex={open ? 0 : -1} aria-label="Cerrar" />
      <div className="sheet__panel" role="dialog" aria-label={messages.village.menuTitle}>
        <div className="sheet__grab" aria-hidden="true" />
        <h2 className="sheet__title">{messages.village.menuTitle}</h2>
        <ul className="sheet__list">
          {places.map((p) => {
            const locked = p.branchFrom && !secretUnlocked
            const visited = isFound(`lugar:${p.id}`)
            return (
              <li key={p.id}>
                <button
                  type="button"
                  className="sheet__item"
                  disabled={locked}
                  tabIndex={open ? 0 : -1}
                  onClick={() => onPick(p.id)}
                >
                  <span className="sheet__thumb" aria-hidden="true">
                    {locked ? <LockIcon /> : <img src={p.art || characters[p.resident].img} alt="" />}
                  </span>
                  <span className="sheet__name">{locked ? messages.village.locked : p.name}</span>
                  {visited && (
                    <span className="sheet__paw" aria-label="visitado">
                      <PawIcon />
                    </span>
                  )}
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}
