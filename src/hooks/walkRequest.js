/**
 * "Seguir a la siguiente parada": la parada deja anotado a dónde ir
 * y, al volver al mapa, Mandarina camina sola hasta allá.
 */
let pending = null

export function requestWalk(id) {
  pending = id
}

/** Mira si hay una caminata pendiente, sin borrarla todavía. */
export function peekWalkRequest() {
  return pending
}

export function takeWalkRequest() {
  const id = pending
  pending = null
  return id
}
