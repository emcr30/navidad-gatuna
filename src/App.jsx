import { useEffect, useState } from 'react'
import Welcome from './pages/Welcome.jsx'
import Village from './pages/Village.jsx'
import Place from './pages/Place.jsx'
import Toast from './components/Toast.jsx'
import MusicToggle from './components/MusicToggle.jsx'
import { ProgressProvider } from './hooks/useProgress.jsx'
import { useHashRoute } from './hooks/useHashRoute.js'

export default function App() {
  const route = useHashRoute()
  const inVillage = route.name === 'village'
  const key = route.name === 'place' ? `place-${route.id}` : route.name

  // El mapa se queda armado (escondido) mientras ella está en una parada:
  // así al volver aparece al instante y en el mismo lugar.
  const [keepVillage, setKeepVillage] = useState(inVillage)
  useEffect(() => {
    if (inVillage) setKeepVillage(true)
  }, [inVillage])

  return (
    <ProgressProvider>
      {!inVillage && (
        <div className={`app app--${route.name}`} key={key}>
          {route.name === 'welcome' && <Welcome />}
          {route.name === 'place' && <Place id={route.id} />}
        </div>
      )}
      {(keepVillage || inVillage) && (
        <div className="app app--village" hidden={!inVillage}>
          <Village active={inVillage} />
        </div>
      )}
      <Toast />
      <MusicToggle />
    </ProgressProvider>
  )
}
