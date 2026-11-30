import { COLS, HIDDEN, TOTAL } from '../../config/board.js';
import { pieceCells } from '../../core/pieces/pieceCells.js';
import { stackTop } from '../shared/stackTop.js';

/**
 * Dónde está de pie la rana ahora según lo que pisa: la pila, una pieza flotante (se mueve con ella)
 * o tu pieza en juego (también). Devuelve { x, y } (y = fila de la rana) o null si se ha quedado sin apoyo.
 */
export function standOn(g, f) {
  const on = f.on, col = Math.max(0, Math.min(COLS - 1, Math.floor(f.x)));
  if (on.kind === 'leaf') {
    const leaf = g.custom.leaves.find((l) => l.id === on.id);
    return leaf ? { x: leaf.x + on.dx, y: leaf.y - 1 } : null;
  }
  if (on.kind === 'piece') {
    if (!g.cur) return null;
    const px = g.cur.x + on.dx, c = Math.floor(px);
    const tops = pieceCells(g.cur).filter(([x]) => x === c).map(([, y]) => y);
    return tops.length ? { x: px, y: Math.min(...tops) - 1 } : null;
  }
  const top = stackTop(g.board, col);
  return top >= TOTAL && !g.board[TOTAL - 1][col] ? { x: col + 0.5, y: TOTAL - 1 } : { x: col + 0.5, y: Math.max(HIDDEN, top - 1) };
}
