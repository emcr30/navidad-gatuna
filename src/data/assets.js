/**
 * Rutas de todas las imágenes. Si cambias una imagen, cámbiala SOLO aquí.
 * Los archivos viven en /public/images (WebP optimizados; los PNG originales
 * siguen en la carpeta /navidadgatuna).
 */
const cat = (name) => `/images/cats/${name}.webp`

export const cats = {
  grisDurmiendo: cat('gris-durmiendo'),
  naranjaRegalo: cat('naranja-regalo'),
  negroBaston: cat('negro-baston'),
  grisLuces: cat('gris-luces'),
  naranjaReno: cat('naranja-reno'),
  negroEsfera: cat('negro-esfera'),
  grisGrunon: cat('gris-grunon'),
  negroCojin: cat('negro-cojin'),
  calicoArbol: cat('calico-arbol'),
  negroRegalo: cat('negro-regalo'),
  grisEscribiendo: cat('gris-escribiendo'),
  naranjaCorriendo: cat('naranja-corriendo'),
  naranjaAcebo: cat('naranja-acebo'),
  negroMedia: cat('negro-media'),
  grisJengibre: cat('gris-jengibre'),
  parejaBufandas: cat('pareja-bufandas'),
  negroCasita: cat('negro-casita'),
  calicoElfo: cat('calico-elfo'),
  naranjaChocolate: cat('naranja-chocolate'),
  grisTaza: cat('gris-taza'),
  tuxedoRegalo: cat('tuxedo-regalo'),
  negroGalletas: cat('negro-galletas'),
  grisSaludando: cat('gris-saludando'),
  naranjaSueter: cat('naranja-sueter'),
}

const flor = (name) => `/images/girasoles/${name}.webp`

/** Gatitos con girasoles (carpeta navidadgatuna/girasoles). */
export const sunflowerCats = {
  durmiendo: flor('gato-durmiendo'),
  maceta: flor('naranja-maceta'),
  negroGirasol: flor('negro-girasol'),
  petalos: flor('gris-petalos'),
  melena: flor('naranja-melena'),
  abejita: flor('negro-abejita'),
  grunon: flor('gris-grunon'),
  hojas: flor('negro-hojas'),
  calico: flor('calico-girasol'),
  negroRamo: flor('negro-ramo'),
  regando: flor('gris-regando'),
  mariposa: flor('naranja-mariposa'),
  jugando: flor('naranja-jugando'),
  canasta: flor('negro-canasta'),
  grisFlor: flor('gris-flor'),
  pareja: flor('pareja-girasoles'),
  carretilla: flor('negro-carretilla'),
  cantando: flor('calico-cantando'),
  naranjaRamo: flor('naranja-ramo'),
  taza: flor('gris-taza'),
  tuxedo: flor('tuxedo-tallos'),
  macetero: flor('negro-macetero'),
  banderita: flor('gris-banderita'),
  florBoca: flor('naranja-flor-boca'),
}

export const village = {
  casita: '/images/village/casita.webp',
  arbolito: '/images/village/arbolito.webp',
}

/** Fotos de los lugares a los que fueron juntas/os. Ponlas en /public/images/photos */
export const photos = {
  // ejemplo: cafe: '/images/photos/cafe.webp',
}
