import { HIDDEN } from '../../config/board.js';
import { touchCell } from './touchCell.js';

/** Si un bloque o la pieza han caído encima de la bola, la saca hacia arriba y sale despedida. */
export function unstickBall(g, b, pieceSet) {
  let guard = 30;
  while (touchCell(g, b, pieceSet) && guard-- > 0) {
    b.y -= 0.5;
    if (b.y < HIDDEN + 0.35) { b.y = HIDDEN + 0.35; break; }
  }
  if (guard < 30 && b.vy > -4) b.vy = -6;
}
