import { COLS, HIDDEN } from '../../config/board.js';
import { stackTop } from '../shared/stackTop.js';
import { PINBALL } from './config.js';

/**
 * Los flippers van montados en las paredes, justo por encima de la pila de su lado: suben y bajan
 * con ella (suavemente, k = cuánto se acercan este paso) para que su punta nunca se meta en los bloques.
 */
export function placeFlippers(g, k = 1) {
  const drop = Math.sin(PINBALL.flipRest) * PINBALL.flipLength;
  for (const f of g.custom.flippers) {
    const cols = f.side < 0 ? [0, 1, 2] : [COLS - 1, COLS - 2, COLS - 3];
    const top = Math.min(...cols.map((x) => stackTop(g.board, x)));
    const target = Math.max(HIDDEN + 3, top - drop - 0.45);
    f.hy += (target - f.hy) * k;
  }
}
