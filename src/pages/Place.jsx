import { lazy, Suspense } from 'react'
import { navigate } from '../hooks/useHashRoute.js'
import { PawIcon } from '../components/icons.jsx'
import { placeById } from '../data/places.js'

/**
 * Cada lugar se carga solo cuando ella entra (el primer ingreso es más rápido).
 * Para agregar un lugar nuevo: crea su archivo en pages/places y regístralo aquí.
 */
const pages = {
  inicio: lazy(() => import('./places/WelcomeHouse.jsx')),
  tienda: lazy(() => import('./places/GiftShop.jsx')),
  cafe: lazy(() => import('./places/MusicCafe.jsx')),
  jardin: lazy(() => import('./places/WinterGarden.jsx')),
  album: lazy(() => import('./places/MemoryCorner.jsx')),
  bosque: lazy(() => import('./places/SecretForest.jsx')),
  correo: lazy(() => import('./places/PostOffice.jsx')),
  estacion: lazy(() => import('./places/TrainStation.jsx')),
  arbol: lazy(() => import('./places/GreatTree.jsx')),
  secreto: lazy(() => import('./places/StarLookout.jsx')),
}

export default function Place({ id }) {
  const Page = pages[id]
  if (!Page || !placeById[id]) {
    navigate('/pueblo')
    return null
  }
  return (
    <Suspense fallback={<div className="loading" aria-label="Cargando"><PawIcon /></div>}>
      <Page />
    </Suspense>
  )
}
