import { HIDDEN } from '../../config/board.js';
import { touching } from './touching.js';

/** Si un bloque o la pieza han caído encima de la bola, la saca hacia arriba hasta un hueco libre. */
export function unstick(g, b, pieceSet) {
  let guard = 30;
  while (touching(g, b, pieceSet) && guard-- > 0) {
    b.y -= 0.5;
    if (b.y < HIDDEN + 0.35) { b.y = HIDDEN + 0.35; break; }
  }
  if (b.vy > 0 && guard < 30) b.vy = -b.vy; // sale despedida hacia arriba
}
