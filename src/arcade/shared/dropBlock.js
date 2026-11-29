import { HIDDEN } from '../../config/board.js';
import { collides } from '../../core/pieces/collides.js';
import { topOut } from '../../core/game/topOut.js';
import { stackTop } from './stackTop.js';

/**
 * Deja caer un bloque de roca en una columna, encima de lo que haya. Si la pieza activa estorba,
 * sube; si la columna ya llega al techo, la partida se acaba. Devuelve la fila donde quedó (o -1).
 */
export function dropBlock(g, x, type = 'G') {
  const y = stackTop(g.board, x) - 1;
  if (y < HIDDEN) { topOut(g); return -1; }
  g.board[y][x] = type;
  if (g.cur && collides(g.board, g.cur)) g.cur.y--;
  if (g.cur && collides(g.board, g.cur)) { topOut(g); return -1; }
  return y;
}
