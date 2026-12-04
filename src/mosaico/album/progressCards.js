import { STARS_PER_CARD } from '../config/album.js';

/**
 * Cromos que da un nivel: uno por cada STARS_PER_CARD estrellas juntadas (contando las de antes y las
 * de ahora) y otro por vencer a un jefe por primera vez.
 */
export function progressCards(starsBefore, starsAfter, firstBoss) {
  return Math.floor(starsAfter / STARS_PER_CARD) - Math.floor(starsBefore / STARS_PER_CARD) + (firstBoss ? 1 : 0);
}
