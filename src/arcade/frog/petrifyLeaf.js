import { COLS, HIDDEN } from '../../config/board.js';
import { collides } from '../../core/pieces/collides.js';
import { topOut } from '../../core/game/topOut.js';

/** Una pieza flotante que llega a la pila se queda de piedra encima: bloques de roca en tu tablero. */
export function petrifyLeaf(g, leaf) {
  const c = g.custom;
  c.leaves = c.leaves.filter((l) => l !== leaf);
  const x0 = Math.max(0, Math.min(COLS - leaf.w, Math.round(leaf.x))), y = Math.floor(leaf.y);
  if (y < HIDDEN) { topOut(g); return; }
  const cells = [];
  for (let x = x0; x < x0 + leaf.w; x++) if (!g.board[y][x]) { g.board[y][x] = 'G'; cells.push([x, y]); }
  g.emit('leafStone', { cells, id: leaf.id });
  if (g.cur && collides(g.board, g.cur)) g.cur.y--;
  if (g.cur && collides(g.board, g.cur)) topOut(g);
}
