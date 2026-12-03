import { COLS } from '../../config/board.js';
import { GOLD_CARD } from './tutorialRun.js';

/** Vacía el tablero y rellena las filas de abajo con `fill` salvo las columnas de `gaps`. */
function rows(g, n, fill, gaps) {
  g.board.forEach((row) => row.fill(null));
  g.custom.grid.forEach((row) => row.fill(null));
  const last = g.board.length - 1;
  for (let r = 0; r < n; r++) for (let x = 0; x < COLS; x++) g.board[last - r][x] = gaps.includes(x) ? null : fill;
}

/**
 * Pasos jugables del tutorial de Fortuna. Cada uno prepara el tablero, entrega su pieza, dice qué
 * hacer (ask) y, al conseguirlo, explica qué acaba de pasar (after). ok(play): ¿la jugada vale?
 */
export const ROUND_STEPS = [
  {
    piece: 'I', setup: (g) => rows(g, 1, 'G', [3, 4, 5, 6]),
    ask: 'Completa la fila con la barra. Cada vez que limpias líneas haces una jugada.',
    after: 'Una línea es una «Simple»: 20 puntos × 2 mult. Cada bloque suma 5 puntos y tu talismán Rubí +4 mult. Se cobra puntos × mult.',
    ok: (p) => p.lines >= 1,
  },
  {
    piece: 'I', setup: (g) => rows(g, 2, 'G', [9]),
    ask: 'Ahora un doble: gira la barra y métela de pie en el hueco de la derecha.',
    after: 'Doble: 50 × 3. Cuantas más líneas de golpe, mucho más valen. El cuádruple (4 líneas) es la jugada reina.',
    ok: (p) => p.lines >= 2,
  },
  {
    piece: 'O', setup: (g) => rows(g, 2, 'O', [8, 9]),
    ask: 'Encaja el cuadrado amarillo: las dos filas quedarán de un solo color.',
    after: 'Línea de color: si una fila es toda del mismo color, +40 puntos y ×2. Las jugadas extra se suman a la de líneas.',
    ok: (p) => p.color,
  },
  {
    piece: 'O', card: GOLD_CARD, setup: (g) => rows(g, 2, 'G', [4, 5]),
    ask: 'Esta pieza brilla: es de oro y al limpiarse da +3 monedas. Hay más mejoras: cristal (×2), brillo (+40 puntos) y neón (+6 mult). Encájala.',
    after: 'El oro da +3 monedas. Hay cristal (×2), brillo (+40 puntos) y neón (+6 mult). Las monedas se gastan en la tienda.',
    ok: (p) => p.lines >= 1,
  },
];

export const TUTORIAL_TARGET = 4000;
