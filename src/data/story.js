/**
 * LA HISTORIA de Mandarina (storytelling).
 * Aquí va todo lo que se cuenta: la carta del inicio y, más adelante,
 * lo que pasa en cada parada del camino.
 */

/** Imagen de cada página de la carta que va recuperando (parada02-nota1). */
export const LETTER_PAGE = '/images/paradas/nota-carta.webp'

/** Primera escena: le llega una carta. */
export const intro = {
  arrived: '¡Te llegó una carta!',
  tapToOpen: 'Toca el sobre para abrirlo',
  button: 'Entrar al pueblo ♡',
}

/**
 * La carta de la parada 1 (tu diseño parada1.png).
 * En pantallas anchas se muestra tu imagen tal cual.
 * En el celular se arma con este texto para que se pueda leer bien.
 */
export const letter1 = {
  image: '/images/story/parada1.webp',
  illustration: '/images/story/parada1-gatito.webp',
  title: ['¡Feliz', 'Navidad!'],
  greeting: '¡Hola, humana! ♡',
  paragraphs: [
    'Dicen que en algún lugar, entre la nieve y las luces de Navidad, existe un pequeño pueblo lleno de gatitos. Un lugar con casitas acogedoras, rincones mágicos y pequeñas sorpresas esperando ser descubiertas.',
    'La otra humana quería que conocieras este lugar. Está un poquito lejos ahora mismo (una situación bastante injusta, si se le pregunta a este gato), y como te extraña, decidió prepararte este pequeño rinconcito para que tengas algo suyo cerquita. Lo hizo con mucho cariño, así que más te vale disfrutarlo. ¡Miau!',
  ],
}

/**
 * PARADA 1 · Casita de bienvenida.
 * Mandarina cuenta qué pasó. Cada línea tiene su imagen (parada01-a, b, c).
 * `effect: 'wind'` hace volar las páginas por la pantalla.
 * [PROVISIONAL] la línea 3 completa: cámbiala si quieres.
 */
export const stop1 = {
  lines: [
    { who: 'caminante', img: '/images/paradas/parada01-a.webp', text: '¡Oh! ¡Una carta para entregar! Parece que viene de la otra humana... ¡Y es bastante larga!' },
    { who: 'caminante', img: '/images/paradas/parada01-b.webp', text: '¡Fuuuush! Una ráfaga de nieve se llevó las páginas por todo el pueblo...', effect: 'wind' },
    { who: 'caminante', img: '/images/paradas/parada01-c.webp', text: 'Tengo que encontrarlas todas. ¿Me ayudas? Los gatitos del pueblo seguro vieron dónde cayeron.' },
  ],
  done: '¡Vamos a buscarlas!',
}

/**
 * PARADA 2 · Tienda de Regalos.
 * Tres regalos. El 2 se lo roba un michito travieso: hay que tocarlo 3 veces.
 */
export const stop2 = {
  gifts: [
    {
      id: 'regalo1',
      box: '/images/paradas/regalo1.webp',
      img: '/images/cats/pareja-bufandas.webp',
      text: 'Te mando un abracito a la distancia.',
    },
    {
      id: 'regalo2',
      box: '/images/paradas/regalo2.webp',
      thief: '/images/cats/tuxedo-regalo.webp', // cámbialo por tu imagen del gato ladrón
      stolen: '¡Un michito travieso se robó el regalo! ¡Atrapa al gato!',
      taps: 3,
      caught: '¡Lo atrapaste! Mira lo que traía…',
      img: '/images/paradas/parada02-valepizza.webp',
      wide: true,
      text: 'Vale por una pizza con aceitunas.',
    },
    {
      id: 'regalo3',
      box: '/images/paradas/regalo3.webp',
      img: LETTER_PAGE,
      wide: true,
      text: '¡Una página de la carta!',
    },
  ],
}

/**
 * PARADA 3 · Cafetería rocola.
 * `lyric`: pega aquí tú misma el fragmento de la letra que quieras dedicarle.
 * `youtube`: el botón del gatito abre este enlace en otra pestaña.
 */
export const stop3 = {
  jukebox: '/images/rocola/rocola.webp',
  sideNote: 'Si quieres escucharlas conmigo, dímelo ♡',
  pick: 'Elige un disco',
  decor: ['01', '02', '10', '11', '19', '20', '17', '14'].map((n) => `/images/rocola/gatito-${n}.webp`),
  discs: [
  {
    id: 'lover',
    cover: '/images/rocola/disco-1.webp',
    album: 'Lover Kitten',
    song: 'Daylight',
    artist: 'Taylor Swift',
    lyric: 'I dont wanna look at anything else now that I saw you',
    youtube: 'https://youtu.be/u9raS7-NisU?list=RDu9raS7-NisU&t=25'
  },
  {
    id: 'folklore',
    cover: '/images/rocola/disco-3.webp',
    album: 'Folklore Kittens',
    song: 'seven',
    artist: 'Taylor Swift',
    lyric: 'And I think you should come live with me and we can be pirates',
    youtube: 'https://youtu.be/pEY-GPsru_E?list=RDpEY-GPsru_E&t=82'
  },
  {
    id: 'morning',
    cover: '/images/rocola/disco-4.webp',
    album: 'Morning Glory',
    song: 'Wonderwall',
    artist: 'Oasis',
    lyric: 'I dont believe that anybody feels the way I do about you now',
    youtube: 'https://youtu.be/bx1Bh8ZvH84?list=RDbx1Bh8ZvH84&t=48'
  },
  {
    id: 'slide',
    cover: '/images/rocola/disco-2.webp',
    album: 'Definitely Meow',
    song: 'Slide Away',
    artist: 'Oasis',
    lyric: 'I dream of you and all the things you say',
    youtube: 'https://youtu.be/3GCSUSwcDwg?list=RD3GCSUSwcDwg&t=32ss',
    secret: true
  },
],
  dedication: 'Para ti ♡',
  listen: 'Aprieta y escúchala ♡',
  listenCat: '/images/rocola/gatito-10.webp',
  secretMessage: '¡MIAU! ¡Lo encontraste! Esta canción tenía algo que los demás discos no tenían… ¡tu siguiente página! Parece que la música también guarda pequeños secretos. ♡',
}

/**
 * PARADA 4 · Bosque nevado. Cinco gatitos escondidos.
 * Los mensajes salen en el orden en que los encuentra (el 5.º entrega la página).
 * x, y: posición en el bosque (en %), w: ancho (en %).
 */
export const stop4 = {
  hint: 'Algunos habitantes del pueblo se han escondido. ¿Puedes encontrarlos?',
  hiding: [
    { img: '/images/bosque/bosque-01.webp', x: 20, y: 50, w: 30 },
    { img: '/images/bosque/bosque-12.webp', x: 62, y: 24, w: 36 },
    { img: '/images/bosque/bosque-16.webp', x: 82, y: 54, w: 30 },
    { img: '/images/bosque/bosque-06.webp', x: 27, y: 90, w: 34 },
    { img: '/images/bosque/bosque-14.webp', x: 75, y: 93, w: 34 },
  ],
  decor: [{ img: '/images/bosque/bosque-07.webp', x: 52, y: 70, w: 15 }],
  messages: [
    '¡Me encontraste! Estaba muy bien escondido, ¿verdad?',
    'Shhh... estaba durmiendo. Bueno, ya que estás aquí, ¡feliz Navidad!',
    '¿Has visto a Mandarina? Creo que está buscando algo.',
    'Tengo una misión importante: ¡recordarte que tomes agüita!',
    '¡Aquí está la página que buscabas! Mandarina dijo que era muy importante.',
  ],
  // [PROVISIONAL] lo que dice Mandarina al final
  celebrate: { img: '/images/paradas/parada01-a.webp', text: '¡Otra página más! ¡Gracias por ayudarme a buscarla!' },
}

/**
 * PARADA 5 · Una cajita de recuerdos (álbum de Polaroids).
 * `title` sale en la parte blanca de la Polaroid y `dedication` debajo,
 * escrita a mano. La foto 6 empieza al revés.
 */
export const stop5 = {
  boxImg: '/images/paradas/parada05.webp',
  frame: '/images/recuerdos/polaroid.webp',
  frameTop: '/images/recuerdos/polaroid-adornos.webp',
  intro:
    '¡Oh! ¿Qué tenemos aquí? ¡Una cajita de recuerdos! Parece que la otra humana guardó algunos momentos especiales. Me ha pedido que te los enseñe, pero están un poquito desordenados. ¿Me ayudas a descubrirlos? ¡Miau! ♡',
  cover: 'Toca para ver la foto ♡',
  photos: [
    { src: '/images/recuerdos/recuerdo1.webp', title: 'Nuestra primera salida', dedication: 'Fuimos a una cafetería y me gustó mucho compartir ese ratito contigo. Aunque, si soy sincera, después descubrí que lo dulce de tus labios podía ser suficiente para olvidarme de cualquier postre.' },
    { src: '/images/recuerdos/recuerdo2.webp', title: 'Aquella noche junto al río', dedication: 'Esta foto fue después de aquel beso junto al río. Ya era de noche y las luces se veían muy bonitas, pero creo que tenía la atención puesta en alguien más.' },
    { src: '/images/recuerdos/recuerdo3.webp', title: 'Una visita al club de lectura', dedication: 'Te llevé a uno de mis lugares favoritos y me gustó mucho compartirlo contigo. Me hizo pensar que incluso las cosas que ya disfruto pueden volverse todavía más bonitas cuando las comparto contigo.' },
    { src: '/images/recuerdos/recuerdo4.webp', title: 'Mi cumpleaños', dedication: 'De todo lo que pasó en mi cumpleaños, hay una imagen que se me quedó especialmente grabada: tú dormidita sobre mis piernas. Te veías tan adorable que me daba penita moverme y despertarte.' },
    { src: '/images/recuerdos/recuerdo5.webp', title: 'Salida al museo', dedication: 'Te tomé esta foto junto a la fuente y la he visto tantas veces que ya debería saberme cada detalle de memoria. Pero siempre termino mirando tu hoyuelito. No puedo evitarlo.' },
    { src: '/images/recuerdos/recuerdo6.webp', title: 'Un regalo muy nuestro', dedication: 'Me regalaste este cuadrito de dos gatitos bajo la noche estrellada y cada vez que lo veo me acuerdo de nuestra salida al cine, de Los Juegos del Hambre y de nuestro famoso “pollito a la brasa”. Definitivamente, no esperaba que una película nos dejara semejante recuerdo. ♡', upsideDown: true },
  ],
  decor: ['/images/cats/gris-luces.webp', '/images/girasoles/negro-canasta.webp', '/images/cats/naranja-reno.webp', '/images/girasoles/gato-durmiendo.webp'],
  ending: {
    img: '/images/paradas/parada01-a.webp',
    text: '¡Qué bonito álbum! Creo que ahora entiendo por qué la otra humana quería guardar estas fotografías. Cada una tiene una pequeña historia. ¡Ah, espera! ¡Entre todas encontré algo! ¡Es otra página! ♡',
  },
}

/**
 * PARADA 6 · El regalo del michito (rompecabezas de 3 × 4 piezas).
 */
export const stop6 = {
  kittyImg: '/images/paradas/parada6.webp',
  puzzle: '/images/puzzle/puzzle.webp',
  cols: 3,
  rows: 4,
  kittySays:
    '¡Oh, no! ¡Mi regalo de Navidad! Estaba preparando algo muy especial, pero se me cayó y todas las piezas terminaron por el suelo. ¡Llevaba mucho tiempo armándolo! ¿Crees que podrías ayudarme a reconstruirlo? Prometo que vale la pena. ♡',
  mandarinaSays: '¡Vamos, vamos! ¡Entre las dos podemos conseguirlo! Solo hay que encontrar dónde va cada piececita. ¡Miau!',
  hint: 'Arrastra cada pieza a su lugar',
  kittyEnd:
    '¡LO CONSEGUIMOS! ¡Mi regalo está completo! Muchas gracias por ayudarme. Ahora sí puedo enseñarte lo que estaba guardando… ¡Hay algo más para ti!',
  mandarinaEnd: { img: '/images/paradas/parada01-a.webp', text: '¡Aquí está! ¡La sexta página de la carta! ♡' },
}

/**
 * PARADA 7 · El jardín de los girasoles. Siete girasoles con un secreto cada uno.
 * El último (`big: true`) es el más grande y guarda la página.
 */
const J = '/images/jardin/'
export const stop7 = {
  gardenCat: '/images/girasoles/calico-girasol.webp',
  intro:
    '¡Ohhh! ¡Mira cuántos girasoles! Este jardín pertenece a un gatito muy curioso. Me contó que sus flores guardan pequeños secretos, pero nunca ha conseguido descubrirlos todos. Dice que cada girasol esconde algo diferente. ¿Me ayudas a investigar? ¡Prometo que no le contaré a nadie lo que encontremos! Miau. ♡',
  hint: 'Toca un girasol para descubrir su secreto',
  flowers: [
    { flower: J + 'flor-1.webp', secret: J + 'secreto-1.webp', name: 'Una mariposa', text: 'Que siempre encuentres cosas bonitas que te sorprendan.' },
    { flower: J + 'flor-2.webp', secret: J + 'secreto-2.webp', name: 'Una abejita', text: 'Que nunca te falten pequeños motivos para sonreír.' },
    { flower: J + 'flor-3.webp', secret: J + 'secreto-3.webp', name: 'Un gatito dormido', text: 'Ojalá siempre tengas tiempo para descansar y disfrutar de las cosas sencillas.' },
    { flower: J + 'flor-4.webp', secret: J + 'secreto-4.webp', name: 'Una estrellita', text: 'Que nunca dejes de ilusionarte con todo lo bonito que está por venir.' },
    { flower: J + 'flor-5.webp', secret: J + 'secreto-5.webp', name: 'Un corazón', text: 'Te mando un poquito de cariño para acompañarte en cualquier día.' },
    { flower: J + 'flor-6.webp', secret: J + 'secreto-6.webp', name: 'Una notita', text: 'No olvides lo especial que eres y lo bonito que es tenerte cerquita.' },
    { flower: J + 'flor-7.webp', secret: J + 'secreto-7.webp', name: 'El girasol más grande', text: '¡Guardaba una página de la carta!', big: true },
  ],
  decor: [J + 'deco-11.webp', J + 'deco-19.webp', J + 'deco-16.webp', J + 'deco-13.webp'],
  ending:
    '¡Mira, mira! ¡Descubrimos todos los secretos! El gatito tenía razón, este jardín estaba lleno de sorpresas. Espera… creo que el girasol más grande estaba guardando algo para ti. ¡Es otra página! ¡Cada vez estamos más cerca! ♡',
}

/**
 * PARADA 8 · Oficina de Correos. Tres sobres; el 3.º trae la página.
 * [PROVISIONAL] `delivered` y `reaction`: cámbialos si quieres.
 */
export const stop8 = {
  mailCat: '/images/correo/cartero.webp',
  intro:
    '¡Oh! ¡Llegamos a correos! Aquí trabajan los gatitos encargados de entregar las cartas del pueblo. Parece que hay algunos sobres esperando por ti. El cartero dice que son bastante especiales. ¡Vamos a abrirlos! ♡',
  hint: 'Toca un sobre para abrirlo',
  envelopes: [
    {
      label: 'Una bienvenida',
      color: 'pink',
      text: '¡Hola, humana! Espero que hayas disfrutado el recorrido hasta aquí. Mandarina dice que eres una visitante muy importante, así que todos en el pueblo estamos haciendo nuestro mejor esfuerzo para que tengas una bonita Navidad.',
    },
    {
      label: 'Una felicitación navideña',
      color: 'green',
      text: 'Espero que estos días estén llenos de momentos bonitos, comida rica, risas y mucho cariño. Que puedas descansar, disfrutar y guardar recuerdos que te hagan sonreír cuando los recuerdes.',
    },
    {
      label: 'Una entrega especial',
      color: 'blue',
      text: 'Este sobre llegó hace un ratito. Tiene una dirección muy particular y parece que viene de alguien que te extraña. ¡Qué misterioso!',
      page: true,
    },
  ],
  delivered: '¡Entrega completada! ¡Todos tus sobres llegaron sanos y salvos! ♡',
  reaction: '¡Miau! Gracias por pasar por correos. Mandarina dice que la siguiente parada te está esperando.',
  next: 'Seguir a la siguiente parada ♡',
}

/**
 * PARADA 9 · Estación de tren. El boleto pendiente y la última página.
 * [PROVISIONAL] `callout` y `happy`: frases del gatito, cámbialas si quieres.
 */
export const stop9 = {
  trainCat: '/images/estacion/trenero.webp',
  ticketImg: '/images/estacion/boleto.webp',
  intro:
    '¡Mira, una estación de trenes! Aquí llegan y salen los gatitos viajeros. Pero parece que hay un boleto esperando a una pasajera muy especial. ¿Será tuyo? Mandarina cree que sí. ♡',
  callout: '¡Psst! Ese boleto del mostrador tiene tu nombre. ¡Tócalo! ♡',
  board: [
    ['Expreso Polar', 'Andén 1', 'A tiempo'],
    ['Tren Mandarina', 'Andén 2', 'Llegando'],
    ['Viaje pendiente', 'Andén ♡', 'Cuando regreses'],
  ],
  ticket: {
    title: 'UN VIAJE PENDIENTE ♡',
    rows: [
      ['Pasajera', 'Tú'],
      ['Destino', 'Una salida juntas'],
      ['Fecha', 'Cuando regreses'],
      ['Asiento', 'A mi lado'],
    ],
    lines: ['«Hay planes que merecen esperar un poquito».', '«Conservar este boleto. No tiene fecha de vencimiento. ♡»'],
  },
  happy: '¡Miau! ¡Y también tengo esto para ti! Lo estaba guardando desde que llegó el tren.',
  done: '¡Listo! ¡Tu boleto está en buenas patas! Espero que ese viaje llegue pronto. ¡Miau! ♡',
  castle: 'Ir al castillo ♡',
}

/**
 * PARADA FINAL · El Castillo.
 * `pages`: las 9 páginas del recorrido, en orden. `id: null` = la carta que
 * recibió al inicio (siempre cuenta). Las demás se revisan con el progreso.
 */
export const stop10 = {
  mandarina: '/images/paradas/parada01-a.webp',
  mandarinaWave: '/images/cats/naranja-reno.webp',
  arrive:
    '¡Lo logramos! ¡Encontramos todas las páginas! No puedo creer que hayamos llegado hasta aquí. La otra humana dejó algo muy importante dentro del castillo. Creo que ya es momento de descubrirlo…',
  doorHint: 'Toca la puerta para entrar ♡',
  missing: 'Todavía faltan algunas páginas. ¡Búscalas en estas paradas y vuelve!',
  pages: [
    { id: null, from: 'La carta del inicio' },
    { id: 'regalo:regalo3', from: 'Tienda de Regalos' },
    { id: 'pagina:cafe', from: 'Cafetería rocola' },
    { id: 'pagina:bosque', from: 'Bosque nevado' },
    { id: 'pagina:album', from: 'Rincón de recuerdos' },
    { id: 'pagina:puzzle', from: 'El regalo del michito' },
    { id: 'pagina:jardin', from: 'Jardín de girasoles' },
    { id: 'pagina:correo', from: 'Oficina postal' },
    { id: 'pagina:estacion', from: 'Estación de tren' },
  ],
  gathering: 'Las páginas se están juntando…',
  /**
   * TU CARTA FINAL, en 9 fragmentos (uno por página), en orden.
   * Mientras estén vacíos se muestra el texto de messages.finalLetter.
   */
  letter: {
    fragments: ['', '', '', '', '', '', '', '', ''],
    signature: '',
  },
  couple: '/images/cats/pareja-bufandas.webp',
  farewell:
    '¡Esta aventura llegó a su fin! Me alegra mucho que hayas venido a visitarnos. Creo que todos los gatitos del pueblo estarán hablando de ti durante mucho tiempo. ¡Feliz Navidad, humana! Y no olvides volver cuando quieras. Aquí siempre tendrás un rinconcito esperándote. ♡',
  partyCats: [
    '/images/rocola/gatito-01.webp',
    '/images/rocola/gatito-02.webp',
    '/images/girasoles/negro-girasol.webp',
    '/images/cats/gris-saludando.webp',
    '/images/rocola/gatito-19.webp',
    '/images/cats/negro-esfera.webp',
    '/images/estacion/trenero.webp',
    '/images/correo/cartero.webp',
  ],
  endTitle: 'Fin de nuestra pequeña aventura',
  endText: '«Gracias por visitar nuestro pueblito. ♡»',
  again: 'Volver a recorrer el pueblo',
  reread: 'Leer la carta otra vez',
}
