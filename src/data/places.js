import { cats, sunflowerCats, village } from './assets.js'

/**
 * EL MAPA (estilo mapa de Mario World, horizontal, con islas).
 *
 * El mundo mide 1600 × 900 unidades. (0,0) es la esquina de arriba a la izquierda.
 * En el celular el mapa ocupa el alto de la pantalla y se desliza de lado.
 */
export const WORLD = { width: 1600, height: 900 }

/**
 * Las paradas. `x`, `y` es donde está la huellita.
 * `art`: imagen que se dibuja encima de la parada (gatito o edificio).
 * `branchFrom` + `unlock`: parada de camino secreto que aparece después.
 */
export const places = [
  {
    id: 'inicio',
    name: 'Casita de bienvenida',
    short: 'Casita',
    x: 200, y: 705,
    art: village.casita,
    artSize: 120,
    resident: 'caminante',
    tint: '#e3f0fc',
    intro: 'Aquí empieza todo. Pasa, que afuera hace frío.',
    comingSoon: 'Un cartelito de bienvenida y una primera cartita.',
  },
  {
    id: 'tienda',
    name: 'Tienda de Regalos',
    short: 'Tienda de Regalos',
    x: 128, y: 515,
    art: cats.naranjaRegalo,
    resident: 'tendero',
    tint: '#e6f1fd',
    intro: 'Tres paquetitos te esperan en el mostrador. Toca uno para abrirlo.',
    comingSoon: 'Tres regalos envueltos: una galería, un mensaje y una sorpresa.',
  },
  {
    id: 'cafe',
    name: 'Cafetería rocola',
    short: 'Rocola',
    x: 432, y: 305,
    art: cats.calicoElfo,
    resident: 'cantante',
    tint: '#e9eefc',
    intro: 'Huele a chocolate caliente y siempre suena algo bonito.',
    comingSoon: 'La playlist: canciones navideñas, Oasis y otras que quiero compartirte.',
  },
  {
    id: 'bosque',
    name: 'Bosque nevado',
    short: 'Bosque',
    x: 612, y: 262,
    art: cats.negroCojin,
    resident: 'dormilon',
    tint: '#e2f2f6',
    intro: 'Algunos habitantes del pueblo se han escondido. ¿Puedes encontrarlos?',
    comingSoon: 'El juego de encontrar a los gatitos escondidos.',
  },
  {
    id: 'album',
    name: 'Rincón de recuerdos',
    short: 'Recuerdos',
    x: 515, y: 665,
    art: cats.grisJengibre,
    resident: 'fotografo',
    tint: '#e6f0fb',
    intro: 'Un álbum con los lugarcitos donde hemos estado.',
    comingSoon: 'Las fotos de los lugares a los que fuimos, como polaroids.',
  },
  {
    id: 'arbol',
    name: 'El regalo del michito',
    short: 'Árbol',
    x: 885, y: 330,
    art: village.arbolito,
    artSize: 150,
    resident: 'decoradora',
    tint: '#e3f2f3',
    intro: 'Los gatitos lo decoraron toda la semana. Algunos adornos esconden secretos.',
    comingSoon: 'Adornos que se pueden tocar y regalitos bajo el árbol.',
  },
  {
    id: 'jardin',
    name: 'Jardín de girasoles',
    short: 'Girasoles',
    x: 1045, y: 640,
    art: sunflowerCats.melena,
    resident: 'jardinero',
    tint: '#eef4fb',
    intro: 'Girasoles que no se rinden ni con la nieve. Toca uno.',
    comingSoon: 'Girasoles y flores que esconden frasecitas.',
  },
  {
    id: 'correo',
    name: 'Oficina postal',
    short: 'Correo',
    x: 1205, y: 560,
    art: cats.grisEscribiendo,
    resident: 'cartero',
    tint: '#e8eefb',
    intro: 'El cartero tiene varias cartas a tu nombre.',
    comingSoon: 'Cartas que se abren: bienvenida, navideña y sorpresa.',
  },
  {
    id: 'estacion',
    name: 'Estación de tren',
    short: 'Estación',
    x: 1425, y: 505,
    art: cats.negroCasita,
    resident: 'jefeEstacion',
    tint: '#e5ecfb',
    intro: 'Hay un boleto guardado con tu nombre.',
    comingSoon: 'Un boletito: una cita pendiente para cuando vuelvas. Te estaré esperando ♡',
  },
  {
    id: 'secreto',
    name: 'Castillo de las estrellas',
    short: 'Castillo',
    x: 1462, y: 262,
    branchFrom: 'estacion',
    unlock: { found: 'pagina:estacion' }, // se abre al recibir la página de la estación
    art: null, // el castillo está dibujado en el mapa
    resident: 'pareja',
    tint: '#234a7d',
    dark: true,
    intro: 'Encontraste el camino secreto.',
    comingSoon: 'La carta final, bajo la nieve y las estrellas.',
  },
]

export const placeById = Object.fromEntries(places.map((p) => [p.id, p]))

/**
 * El camino principal: paradas (por id) y puntos intermedios {x, y}
 * para que pase por los puentes y rodee el lago.
 */
export const route = [
  'inicio',
  'tienda',
  { x: 236, y: 452 }, // puente 1
  { x: 350, y: 378 },
  'cafe',
  'bosque',
  { x: 585, y: 372 },
  { x: 566, y: 440 }, // puente 2
  { x: 560, y: 530 },
  'album',
  { x: 668, y: 572 },
  { x: 786, y: 556 },
  { x: 828, y: 520 }, // puente 3
  { x: 846, y: 418 },
  'arbol',
  { x: 958, y: 372 },
  { x: 984, y: 412 }, // puente 4
  { x: 1002, y: 505 },
  'jardin',
  'correo',
  { x: 1298, y: 600 }, // puente 5
  { x: 1352, y: 566 },
  'estacion',
]

/** Puentes de madera: de un punto a otro (coinciden con el camino). */
export const bridges = [
  [{ x: 236, y: 452 }, { x: 350, y: 378 }],
  [{ x: 566, y: 440 }, { x: 560, y: 530 }],
  [{ x: 828, y: 520 }, { x: 846, y: 418 }],
  [{ x: 984, y: 412 }, { x: 1002, y: 505 }],
  [{ x: 1298, y: 600 }, { x: 1352, y: 566 }],
]

/**
 * Gatitos que viven en el mapa como decoración (no son paradas).
 * En la Fase 4 algunos se volverán secretos que se pueden tocar.
 */
export const mapDecor = [
  { img: sunflowerCats.calico, x: 1150, y: 720, size: 66 },
  { img: sunflowerCats.canasta, x: 985, y: 760, size: 62 },
  { img: sunflowerCats.carretilla, x: 1262, y: 750, size: 70 },
  { img: sunflowerCats.durmiendo, x: 1120, y: 500, size: 58 },
  { img: cats.grisDurmiendo, x: 92, y: 675, size: 54 },
  { img: cats.naranjaAcebo, x: 470, y: 770, size: 58 },
  { img: cats.grisLuces, x: 990, y: 230, size: 58 },
  { img: cats.negroMedia, x: 760, y: 240, size: 48 },
  { img: cats.tuxedoRegalo, x: 760, y: 770, size: 58 },
  { img: cats.naranjaChocolate, x: 330, y: 220, size: 54 },
  { img: cats.negroGalletas, x: 1520, y: 560, size: 56 },
]

/**
 * ORDEN DE LAS PARADAS y cuándo se considera TERMINADA cada una.
 * Una parada se abre solo cuando la anterior está terminada.
 * `doneWhen`: lo que tiene que haber encontrado ahí (ids de surprises.js),
 * o 'hecho:<id>' para paradas que no tienen página (la Casita).
 */
export const stopOrder = [
  { id: 'inicio', doneWhen: ['hecho:inicio'] },
  { id: 'tienda', doneWhen: ['regalo:regalo1', 'regalo:regalo2', 'regalo:regalo3'] },
  { id: 'cafe', doneWhen: ['pagina:cafe'] },
  { id: 'bosque', doneWhen: ['pagina:bosque'] },
  { id: 'album', doneWhen: ['pagina:album'] },
  { id: 'arbol', doneWhen: ['pagina:puzzle'] },
  { id: 'jardin', doneWhen: ['pagina:jardin'] },
  { id: 'correo', doneWhen: ['pagina:correo'] },
  { id: 'estacion', doneWhen: ['pagina:estacion'] },
  { id: 'secreto', doneWhen: [] },
]
