import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { TOTAL_SURPRISES } from '../data/surprises.js'

/**
 * Progreso de la visita, guardado solo en el navegador (localStorage).
 * No se envía a ningún lado.
 * Para reiniciar el progreso al probar: abre la página con ?reset al final.
 */
const KEY = 'christmas-cat-village:v1'
const empty = { found: [], notices: [], position: 'inicio' }

function load() {
  try {
    if (new URLSearchParams(window.location.search).has('reset')) {
      localStorage.removeItem(KEY)
      return empty
    }
    return { ...empty, ...JSON.parse(localStorage.getItem(KEY) || '{}') }
  } catch {
    return empty
  }
}

const ProgressContext = createContext(null)

export function ProgressProvider({ children }) {
  const [state, setState] = useState(load)
  const [toast, setToast] = useState(null)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state))
    } catch {
      /* modo incógnito o sin espacio: no pasa nada */
    }
  }, [state])

  const foundRef = useRef(state.found)
  foundRef.current = state.found

  const discover = useCallback((id, message) => {
    if (foundRef.current.includes(id)) return
    foundRef.current = [...foundRef.current, id]
    if (message) setToast({ id, message, at: Date.now() })
    setState((s) => (s.found.includes(id) ? s : { ...s, found: [...s.found, id] }))
  }, [])

  /** Avisito que se muestra una sola vez y NO suma al contador. */
  const notifyOnce = useCallback((id, message) => {
    setState((s) => (s.notices.includes(id) ? s : { ...s, notices: [...s.notices, id] }))
    if (message && !state.notices.includes(id)) setToast({ id, message, at: Date.now() })
  }, [state.notices])

  const setPosition = useCallback((position) => setState((s) => ({ ...s, position })), [])

  const value = useMemo(
    () => ({
      found: state.found,
      notices: state.notices,
      position: state.position,
      isFound: (id) => state.found.includes(id),
      visitedCount: state.found.filter((f) => f.startsWith('lugar:')).length,
      total: TOTAL_SURPRISES,
      discover,
      notifyOnce,
      setPosition,
      toast,
      clearToast: () => setToast(null),
    }),
    [state, discover, notifyOnce, setPosition, toast],
  )

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
}

export function useProgress() {
  return useContext(ProgressContext)
}
