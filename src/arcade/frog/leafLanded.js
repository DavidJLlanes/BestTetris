import { TOTAL } from '../../config/board.js';
import { leafCols } from './leafCols.js';

/** ¿La pieza flotante ya se apoya en la pila (o en el fondo)? */
export function leafLanded(g, leaf) {
  const below = Math.floor(leaf.y + 1);
  if (below >= TOTAL) return true;
  if (below < 0) return false;
  return leafCols(leaf).some((x) => g.board[below][x]);
}
