import Welcome from './pages/Welcome.jsx'
import Village from './pages/Village.jsx'
import Place from './pages/Place.jsx'
import Toast from './components/Toast.jsx'
import { ProgressProvider } from './hooks/useProgress.jsx'
import { useHashRoute } from './hooks/useHashRoute.js'

export default function App() {
  const route = useHashRoute()
  const key = route.name === 'place' ? `place-${route.id}` : route.name

  return (
    <ProgressProvider>
      <div className={`app app--${route.name}`} key={key}>
        {route.name === 'welcome' && <Welcome />}
        {route.name === 'village' && <Village />}
        {route.name === 'place' && <Place id={route.id} />}
      </div>
      <Toast />
    </ProgressProvider>
  )
}
