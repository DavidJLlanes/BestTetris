import { COLS, TOTAL } from '../../config/board.js';

/**
 * Gravedad de cascada: en cada columna las gemas caen hasta apoyarse. Devuelve el tablero nuevo
 * y la lista de caídas { x, from, to, type } para animarlas.
 */
export function collapseColumns(board) {
  const next = board.map((row) => row.slice()), falls = [];
  for (let x = 0; x < COLS; x++) {
    let to = TOTAL - 1;
    for (let y = TOTAL - 1; y >= 0; y--) {
      const t = board[y][x];
      if (!t) continue;
      if (to !== y) { next[to][x] = t; next[y][x] = null; falls.push({ x, from: y, to, type: t }); }
      to--;
    }
  }
  return { board: next, falls };
}
