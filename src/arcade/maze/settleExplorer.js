import { TOTAL } from '../../config/board.js';
import { walkable } from './walkable.js';

/** Si el bloque donde estaba se ha ido, el explorador cae hasta el siguiente bloque o el fondo. */
export function settleExplorer(g) {
  const e = g.custom.explorer;
  if (walkable(g, e.x, e.y)) return;
  const from = e.y;
  while (e.y < TOTAL - 1 && !walkable(g, e.x, e.y)) e.y++;
  if (e.y > from) g.emit('explorerFall', { x: e.x, y: e.y, rows: e.y - from });
}
