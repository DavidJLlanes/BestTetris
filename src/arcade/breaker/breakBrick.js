import { HIDDEN } from '../../config/board.js';
import { BREAKER } from './config.js';

/** La bola rompe un bloque de la pila: hueco, puntos y aviso para las chispas. */
export function breakBrick(g, x, y) {
  if (y < HIDDEN || (g.clearing && g.clearing.rows.includes(y))) return false; // las filas que se van no se tocan
  const type = g.board[y][x];
  if (!type) return false;
  g.board[y][x] = null;
  const points = BREAKER.brickPoints * g.level;
  g.score += points;
  g.stats.bricks = (g.stats.bricks || 0) + 1;
  g.emit('brick', { x, y, type, points });
  return true;
}
