import { LEVEL_COUNT } from '../config/barrios.js';
import { levelStars } from './levelStars.js';

/** El primer nivel sin superar (o el último, si están todos). */
export function nextLevel() {
  for (let n = 1; n <= LEVEL_COUNT; n++) if (!levelStars(n)) return n;
  return LEVEL_COUNT;
}
