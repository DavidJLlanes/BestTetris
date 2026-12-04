/**
 * Formas de Mosaico, dibujadas como filas de texto (# = bloque). Cada forma tiene su color
 * (uno de los 7 de la paleta del juego) y un peso: cuanto más alto, más a menudo sale.
 * La bandeja las da en cualquier orientación; girarlas cuesta un giro.
 */
export const SHAPES = {
  uno: { rows: ['#'], color: 'O', weight: 2 },
  dos: { rows: ['##'], color: 'S', weight: 5 },
  tres: { rows: ['###'], color: 'I', weight: 6 },
  codo: { rows: ['#.', '##'], color: 'L', weight: 6 },
  barra: { rows: ['####'], color: 'I', weight: 6 },
  cuadro: { rows: ['##', '##'], color: 'O', weight: 8 },
  te: { rows: ['###', '.#.'], color: 'T', weight: 6 },
  ese: { rows: ['.##', '##.'], color: 'S', weight: 5 },
  zeta: { rows: ['##.', '.##'], color: 'Z', weight: 5 },
  jota: { rows: ['#..', '###'], color: 'J', weight: 6 },
  ele: { rows: ['..#', '###'], color: 'L', weight: 6 },
  vara: { rows: ['#####'], color: 'Z', weight: 3 },
  escuadra: { rows: ['#..', '#..', '###'], color: 'J', weight: 3 },
  losa: { rows: ['##', '##', '##'], color: 'T', weight: 4 },
  bloque: { rows: ['###', '###', '###'], color: 'O', weight: 2 },
  gancho: { rows: ['#.#', '###'], color: 'J', weight: 3 },
  cruz: { rows: ['.#.', '###', '.#.'], color: 'T', weight: 2 },
  diagonal: { rows: ['#.', '.#'], color: 'S', weight: 3 },
  escalon: { rows: ['#..', '##.', '.##'], color: 'Z', weight: 2 },
  palo: { rows: ['###', '.#.', '.#.'], color: 'I', weight: 2 },
  bota: { rows: ['#.', '#.', '#.', '##'], color: 'L', weight: 3 },
};

/** Todas las formas (la partida libre usa las de progress/freeSet: se abren venciendo jefes). */
export const FREE_SET = Object.keys(SHAPES);

/** Formas que se suman en cada barrio de la ciudad (las de antes siguen saliendo). */
export const SHAPES_BY_BARRIO = [
  ['uno', 'dos', 'tres', 'codo', 'barra', 'cuadro', 'te', 'jota', 'ele'],
  ['ese', 'zeta'],
  ['vara'],
  ['escuadra'],
  ['losa'],
  ['bloque'],
  ['gancho'],
  ['diagonal'],
  ['bota'],
  ['cruz'],
  ['escalon'],
  ['palo'],
];

/** Formas que pueden salir en un barrio (0 a 11). */
export const shapesFor = (barrio) => SHAPES_BY_BARRIO.slice(0, barrio + 1).flat();
