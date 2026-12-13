import { cats, sunflowerCats } from './assets.js'

/**
 * Los habitantes del pueblo. Cada uno tiene nombre, imagen y una frasecita.
 * Los nombres son provisionales: cámbialos como quieras.
 */
export const characters = {
  guia: { name: 'Michi Guía', img: cats.grisSaludando, line: '¡Bienvenida! Yo te acompaño.' },
  caminante: { name: 'Mandarina', img: cats.naranjaSueter, line: '¡Vamos, vamos!' },
  tendero: { name: 'Don Moño', img: cats.naranjaRegalo, line: 'Los regalos no se abren solos…' },
  cantante: { name: 'Calicanto', img: cats.calicoElfo, line: '♪ Fa la la la miau ♪' },
  barista: { name: 'Cacao', img: cats.naranjaChocolate, line: '¿Un chocolatito calentito?' },
  jardinero: { name: 'Profe Semilla', img: sunflowerCats.regando, line: 'Los girasoles también aguantan el frío.' },
  fotografo: { name: 'Jengibre', img: cats.grisJengibre, line: 'Aquí guardo los lugarcitos bonitos.' },
  dormilon: { name: 'Carbón', img: cats.negroCojin, line: 'zzz…' },
  cartero: { name: 'Profe Bigotes', img: cats.grisEscribiendo, line: 'Tengo cartas a tu nombre.' },
  jefeEstacion: { name: 'Hollín', img: cats.negroCasita, line: 'El próximo tren tiene un boleto para ti.' },
  decoradora: { name: 'Pecas', img: cats.calicoArbol, line: '¡Me falta poner la estrella!' },
  pareja: { name: 'Los inseparables', img: cats.parejaBufandas, line: '' },
}
