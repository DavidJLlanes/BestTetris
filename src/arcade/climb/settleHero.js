import { HIDDEN, TOTAL } from '../../config/board.js';
import { stackTop } from '../shared/stackTop.js';
import { canStand } from './canStand.js';
import { isOpen } from '../shared/isOpen.js';
import { startMove } from './startMove.js';

/**
 * El héroe siempre acaba de pie: si un bloque cae donde estaba, se sube encima; si le quitan el
 * suelo, cae hasta el siguiente apoyo. Devuelve true si ha tenido que moverse.
 */
export function settleHero(g) {
  const h = g.custom.hero; // la pieza en juego no cuenta: puede pasarle por encima sin tocarle
  if (canStand(g, h.x, h.y)) return false;
  if (g.board[h.y][h.x]) { // aplastado: sale por encima del bloque
    const y = Math.max(HIDDEN, stackTop(g.board, h.x) - 1);
    g.emit('heroBump', { x: h.x, y });
    h.fx = h.x; h.fy = h.y; h.y = y; h.kind = 'jump'; h.t = 0; h.dur = 0.25;
    return true;
  }
  let y = h.y;
  while (y < TOTAL - 1 && !canStand(g, h.x, y) && isOpen(g, h.x, y + 1)) y++;
  if (y === h.y) return false;
  startMove(g, { x: h.x, y, kind: 'fall' });
  g.emit('heroFall', { x: h.x, y, rows: y - h.fy });
  return true;
}
