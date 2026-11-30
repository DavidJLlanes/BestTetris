import { COLS, TOTAL } from '../../config/board.js';
import { PINBALL } from './config.js';

/** Mesa inicial: filas de parachoques de colores, cada una con un hueco que no coincide con el de debajo. */
export function seedTable(g) {
  const { tableRows, rowColors } = PINBALL, used = new Set();
  for (let i = 0; i < tableRows; i++) {
    let hole;
    do hole = Math.floor(g.random() * COLS); while (used.has(hole));
    used.add(hole);
    g.board[TOTAL - tableRows + i] = Array.from({ length: COLS }, (_, x) => (x === hole ? null : rowColors[i % rowColors.length]));
  }
}
