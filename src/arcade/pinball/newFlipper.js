import { COLS, TOTAL } from '../../config/board.js';
import { PINBALL } from './config.js';

/** Un flipper: side = -1 a la izquierda (bisagra en la pared izquierda) o 1 a la derecha. */
export const newFlipper = (side) => ({ side, hx: side < 0 ? 0.12 : COLS - 0.12, hy: TOTAL - 4, a: PINBALL.flipRest, t: -1 });
