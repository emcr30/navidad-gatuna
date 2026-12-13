import { useMemo } from 'react'

/**
 * Nieve hecha solo con CSS (ligera para celulares modestos).
 * `active`: si es false, la nieve se desvanece poco a poco (clima que cambia).
 * Con "reducir movimiento" activado, la nieve no se muestra.
 */
export default function Snowfall({ count = 36, active = true, className = '' }) {
  // En celulares o equipos modestos, la mitad de copos (se ve igual de bonito).
  const light = typeof window !== 'undefined' && (window.innerWidth < 700 || (navigator.hardwareConcurrency || 8) <= 4)
  const n = light ? Math.ceil(count / 2) : count
  const flakes = useMemo(
    () =>
      Array.from({ length: n }, (_, i) => ({
        id: i,
        left: Math.random() * 105 - 5,
        size: 3 + Math.random() * 5,
        duration: 8 + Math.random() * 9,
        delay: -Math.random() * 17,
        drift: 20 + Math.random() * 70, // el viento empuja un poco hacia la derecha
        opacity: 0.55 + Math.random() * 0.45,
      })),
    [n],
  )

  return (
    <div className={`snowfall ${active ? 'is-active' : ''} ${className}`} aria-hidden="true">
      {flakes.map((f) => (
        <span
          key={f.id}
          className="snowflake"
          style={{
            left: `${f.left}%`,
            width: f.size,
            height: f.size,
            opacity: f.opacity,
            animationDuration: `${f.duration}s`,
            animationDelay: `${f.delay}s`,
            '--drift': `${f.drift}px`,
          }}
        />
      ))}
    </div>
  )
}
