import { useCallback, useEffect, useState } from 'react'
import VillageMap from '../components/VillageMap.jsx'
import PlaceMenu from '../components/PlaceMenu.jsx'
import DiscoveryCounter from '../components/DiscoveryCounter.jsx'
import Snowfall from '../components/Snowfall.jsx'
import { SignIcon, SnowCloudIcon, SunCloudIcon } from '../components/icons.jsx'
import { messages } from '../data/messages.js'
import { places } from '../data/places.js'
import { navigate, previousRoute } from '../hooks/useHashRoute.js'
import { preloadAllCode, preloadPlace, preloadSoon } from './preload.js'
import { route as mapRoute } from '../data/places.js'
import { useProgress } from '../hooks/useProgress.jsx'
import { useWeather } from '../hooks/useWeather.js'

/** Escena 2: el mapa del pueblo (centro de navegación). */
export default function Village({ active = true }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const { visitedCount, setPosition, notifyOnce, isFound, isUnlocked, blockerOf, say, nextStop } = useProgress()
  // El cartel con las indicaciones sale siempre al entrar (no al volver de un lugar).
  const [signOpen, setSignOpen] = useState(() => previousRoute()?.name !== 'place')
  const snowing = useWeather(true)
  const m = messages.village

  const secret = places.find((p) => p.unlock)
  const secretUnlocked =
    !secret ||
    (secret.unlock.found ? isFound(secret.unlock.found) : visitedCount >= secret.unlock.minVisited)

  useEffect(() => {
    if (secret && secretUnlocked) notifyOnce('camino-secreto', '¡Se abrió un camino secreto!')
  }, [secret, secretUnlocked, notifyOnce])

  const onArrive = useCallback((id) => navigate(`/lugar/${id}`), [])

  // Precarga: el código de todas las paradas y las imágenes de las 2 próximas sin visitar.
  useEffect(() => {
    if (!active) return
    preloadAllCode()
    const next = mapRoute.filter((r) => typeof r === 'string' && !isFound(`lugar:${r}`)).slice(0, 2)
    preloadSoon(next)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active])

  // Cada vez que vuelve al mapa desde la bienvenida, el cartel con las indicaciones aparece.
  useEffect(() => {
    if (active && previousRoute()?.name === 'welcome') setSignOpen(true)
  }, [active])
  const onFirstMove = useCallback(() => setSignOpen(false), [])

  const pickFromMenu = (id) => {
    if (!isUnlocked(id)) {
      const b = blockerOf(id)
      say(b ? `Primero termina «${b.short}» ♡` : 'Todavía no se puede ♡')
      return
    }
    preloadPlace(id)
    setMenuOpen(false)
    setPosition(id)
    navigate(`/lugar/${id}`)
  }

  return (
    <main className={`scene village ${snowing ? 'is-snowing' : ''}`}>
      <header className="topbar topbar--village">
        <p className="topbar__title">Christmas Cat Village</p>
        <DiscoveryCounter />
        <button type="button" className="btn-menu" onClick={() => setMenuOpen(true)}>
          {m.menuButton}
        </button>
      </header>

      <div className="village__stage">
        <VillageMap
          onArrive={onArrive}
          onFirstMove={onFirstMove}
          onWalkStart={preloadPlace}
          secretUnlocked={secretUnlocked}
          active={active}
        />
        <div className="weather-tint" aria-hidden="true" />
        <Snowfall count={48} active={snowing} />
        <span className="weather-badge" aria-label={snowing ? 'Está nevando' : 'Cielo despejado'}>
          {snowing ? <SnowCloudIcon /> : <SunCloudIcon />}
        </span>

        {signOpen ? (
          <section className="sign" aria-labelledby="sign-title">
            <button type="button" className="sign__close" onClick={() => setSignOpen(false)} aria-label="Cerrar cartel">
              ✕
            </button>
            <h1 id="sign-title" className="sign__title">{m.signTitle}</h1>
            <p className="sign__subtitle">{m.signSubtitle}</p>
            <p className="sign__hint">{m.hint}</p>
            {nextStop === 'inicio' && <p className="sign__start">Empieza por la Casita, la huellita que brilla ♡</p>}
          </section>
        ) : (
          <button type="button" className="sign-mini" onClick={() => setSignOpen(true)} aria-label="Ver cartel de bienvenida">
            <SignIcon />
          </button>
        )}
      </div>

      <PlaceMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        onPick={pickFromMenu}
        secretUnlocked={secretUnlocked}
      />
    </main>
  )
}
