import PlaceScene from '../../components/PlaceScene.jsx'
import StoryDialog from '../../components/StoryDialog.jsx'
import { placeById } from '../../data/places.js'
import { stop1 } from '../../data/story.js'
import { navigate } from '../../hooks/useHashRoute.js'

/** Parada 1 · Casita de bienvenida: Mandarina cuenta qué pasó con la carta. */
export default function WelcomeHouse() {
  const place = placeById.inicio
  return (
    <PlaceScene place={place} hideHero>
      <StoryDialog lines={stop1.lines} doneLabel={stop1.done} onDone={() => navigate('/pueblo')} />
    </PlaceScene>
  )
}
