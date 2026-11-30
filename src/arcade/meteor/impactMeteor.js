import { COLS, HIDDEN } from '../../config/board.js';
import { stackTop } from '../shared/stackTop.js';
import { dropBlock } from '../shared/dropBlock.js';
import { raiseWith } from '../shared/raiseWith.js';

/**
 * Un meteorito que no derribaste choca con la pila: rompe los bloques de arriba en un cráter de tres,
 * se queda incrustado como roca y además sube una fila de basura.
 */
export function impactMeteor(g, m, col) {
  const c = g.custom;
  c.meteors = c.meteors.filter((o) => o !== m);
  const top = stackTop(g.board, col), broken = [];
  for (const x of [col - 1, col, col + 1]) {
    if (x < 0 || x >= COLS) continue;
    const y = stackTop(g.board, x);
    if (y < g.board.length && Math.abs(y - top) <= 1 && y >= HIDDEN) { broken.push([x, y, g.board[y][x]]); g.board[y][x] = null; }
  }
  g.stats.impacts = (g.stats.impacts || 0) + 1;
  g.emit('meteorImpact', { x: m.x, y: Math.min(top, g.board.length) - 0.5, col, broken });
  if (dropBlock(g, col, 'G') < 0) return;
  raiseWith(g, 1, () => {});
}
