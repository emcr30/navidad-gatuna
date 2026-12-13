import { useEffect, useState } from 'react'
import { isMusicOn, onMusicChange, toggleMusic } from '../hooks/bgMusic.js'

/** Botoncito redondo para prender o apagar la música de fondo. */
export default function MusicToggle() {
  const [on, setOn] = useState(isMusicOn)
  useEffect(() => onMusicChange(setOn), [])

  return (
    <button
      type="button"
      className={`music-toggle ${on ? '' : 'is-off'}`}
      onClick={toggleMusic}
      aria-label={on ? 'Apagar la música' : 'Prender la música'}
      title={on ? 'Apagar la música' : 'Prender la música'}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M9 17.5V6l10-2v11.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="6.5" cy="17.5" r="2.5" fill="currentColor" />
        <circle cx="16.5" cy="15.5" r="2.5" fill="currentColor" />
        {!on && <path d="M4 4l16 16" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />}
      </svg>
    </button>
  )
}
