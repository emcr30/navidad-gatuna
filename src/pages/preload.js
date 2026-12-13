import * as story from '../data/story.js'
import { placeById } from '../data/places.js'
import { characters } from '../data/characters.js'

/**
 * Carga anticipada: el código y las imágenes de cada parada se descargan
 * ANTES de entrar (en segundo plano o mientras Mandarina camina),
 * así al llegar ya está todo listo y no se siente lento.
 */
export const loaders = {
  inicio: () => import('./places/WelcomeHouse.jsx'),
  tienda: () => import('./places/GiftShop.jsx'),
  cafe: () => import('./places/MusicCafe.jsx'),
  jardin: () => import('./places/WinterGarden.jsx'),
  album: () => import('./places/MemoryCorner.jsx'),
  bosque: () => import('./places/SecretForest.jsx'),
  correo: () => import('./places/PostOffice.jsx'),
  estacion: () => import('./places/TrainStation.jsx'),
  arbol: () => import('./places/GreatTree.jsx'),
  secreto: () => import('./places/StarLookout.jsx'),
}

const stopData = {
  inicio: story.stop1,
  tienda: story.stop2,
  cafe: story.stop3,
  bosque: story.stop4,
  album: story.stop5,
  arbol: story.stop6,
  jardin: story.stop7,
  correo: story.stop8,
  estacion: story.stop9,
  secreto: story.stop10,
}

/** Todas las rutas de imágenes que aparecen dentro de los datos de una parada. */
function imagesOf(id) {
  const found = new Set()
  const walk = (v) => {
    if (typeof v === 'string') {
      if (v.startsWith('/images/')) found.add(v)
    } else if (Array.isArray(v)) v.forEach(walk)
    else if (v && typeof v === 'object') Object.values(v).forEach(walk)
  }
  walk(stopData[id])
  const place = placeById[id]
  if (place) {
    walk(characters[place.resident]?.img)
    // la página de la carta aparece en casi todas las paradas
    if (id !== 'inicio') found.add(story.LETTER_PAGE)
  }
  return [...found]
}

const done = new Set()
const keep = [] // mantiene vivas las imágenes precargadas

/** Precarga el código y las imágenes de una parada (solo una vez). */
export function preloadPlace(id) {
  if (!loaders[id] || done.has(id)) return
  done.add(id)
  loaders[id]().catch(() => done.delete(id))
  imagesOf(id).forEach((src) => {
    const img = new Image()
    img.decoding = 'async'
    img.src = src
    keep.push(img)
  })
}

/** Cuando el navegador está libre: el código de todas las paradas (pesa poco). */
export function preloadAllCode() {
  const run = () => Object.values(loaders).forEach((load) => load().catch(() => {}))
  if ('requestIdleCallback' in window) window.requestIdleCallback(run, { timeout: 3000 })
  else setTimeout(run, 1500)
}

/** Cuando el navegador está libre: las imágenes de las próximas paradas. */
export function preloadSoon(ids) {
  const run = () => ids.forEach(preloadPlace)
  if ('requestIdleCallback' in window) window.requestIdleCallback(run, { timeout: 4000 })
  else setTimeout(run, 2000)
}
