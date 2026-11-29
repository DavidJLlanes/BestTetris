import { INVASION } from './config.js';

/** Centro de un dron en celdas, según la posición de la flota. */
export function invaderPos(f, d) {
  return { x: f.x + d.c * INVASION.gapX + 0.5, y: f.y + d.r * INVASION.gapY + 0.5 };
}
