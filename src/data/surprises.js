import { places } from './places.js'

/**
 * Lista de todo lo que se puede descubrir. El contador usa esta lista.
 * - Visitar cada lugar por primera vez cuenta como un descubrimiento.
 * - En la Fase 4 se agregan los secretos (gatitos escondidos, adornos, etc.).
 */
export const surprises = [
  ...places.map((p) => ({
    id: `lugar:${p.id}`,
    type: 'lugar',
    title: p.name,
  })),
  { id: 'regalo:regalo1', type: 'regalo', title: 'Regalo 1' },
  { id: 'regalo:regalo2', type: 'juego', title: 'Regalo 2' },
  { id: 'regalo:regalo3', type: 'carta', title: 'Regalo 3' },
  { id: 'pagina:cafe', type: 'carta', title: 'Página de la rocola' },
  { id: 'pagina:bosque', type: 'carta', title: 'Página del bosque' },
  { id: 'pagina:album', type: 'carta', title: 'Página del álbum' },
  { id: 'pagina:puzzle', type: 'carta', title: 'Página del rompecabezas' },
  { id: 'pagina:jardin', type: 'carta', title: 'Página del jardín' },
  { id: 'pagina:correo', type: 'carta', title: 'Página del correo' },
  { id: 'pagina:estacion', type: 'carta', title: 'Página de la estación' },
  // Fase 4: { id: 'secreto:estrella', type: 'mensaje', title: 'La estrella fugaz' }, …
]

export const TOTAL_SURPRISES = surprises.length
