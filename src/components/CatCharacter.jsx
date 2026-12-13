import { useEffect, useRef, useState } from 'react'
import { characters } from '../data/characters.js'

/**
 * Un gatito del pueblo. Si se toca, salta y dice su frase.
 * `who` es la clave en data/characters.js.
 */
export default function CatCharacter({ who, size = 120, talk = true, className = '', style }) {
  const c = characters[who]
  const [bubble, setBubble] = useState(false)
  const timer = useRef()
  useEffect(() => () => clearTimeout(timer.current), [])
  if (!c) return null

  const onTap = () => {
    if (!talk || !c.line) return
    setBubble(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setBubble(false), 2200)
  }

  return (
    <button
      type="button"
      className={`cat ${bubble ? 'cat--hop' : ''} ${className}`}
      style={{ width: size, ...style }}
      onClick={onTap}
      aria-label={c.line ? `${c.name} dice: ${c.line}` : c.name}
    >
      <img src={c.img} alt="" width={size} height={size} draggable="false" />
      {bubble && <span className="cat__bubble" role="status">{c.line}</span>}
    </button>
  )
}
