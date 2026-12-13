import PlaceScene from '../../components/PlaceScene.jsx'
import StoryDialog from '../../components/StoryDialog.jsx'
import { placeById } from '../../data/places.js'
import { stop1 } from '../../data/story.js'
import { goToNext } from '../../components/NextStopButton.jsx'
import { useProgress } from '../../hooks/useProgress.jsx'

/** Parada 1 · Casita de bienvenida: Mandarina cuenta qué pasó con la carta. */
export default function WelcomeHouse() {
  const place = placeById.inicio
  const { markDone } = useProgress()
  const finish = () => {
    markDone('inicio')
    goToNext('tienda')
  }
  return (
    <PlaceScene place={place} hideHero>
      <StoryDialog lines={stop1.lines} doneLabel={stop1.done} onDone={finish} />
    </PlaceScene>
  )
}
