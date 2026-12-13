import { useEffect, useState } from 'react'

/**
 * Clima del pueblo, como en Stardew Valley: a ratos nieva y a ratos escampa.
 * Los tiempos (en segundos) se pueden cambiar aquí.
 */
const SNOW = [35, 55] // cuánto dura una nevada
const CLEAR = [22, 40] // cuánto dura el cielo despejado

const between = ([a, b]) => (a + Math.random() * (b - a)) * 1000

export function useWeather(startSnowing = true) {
  const [snowing, setSnowing] = useState(startSnowing)
  useEffect(() => {
    const t = setTimeout(() => setSnowing((s) => !s), between(snowing ? SNOW : CLEAR))
    return () => clearTimeout(t)
  }, [snowing])
  return snowing
}
