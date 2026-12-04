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
};

/** Formas de la partida libre (en la fase de la ciudad se irán desbloqueando). */
export const FREE_SET = Object.keys(SHAPES);
