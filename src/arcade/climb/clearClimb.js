import { afterClear } from '../shared/afterClear.js';
import { shiftHero } from './shiftHero.js';

/** Al quitar filas, el héroe baja con su suelo (y si su suelo era la fila que se va, cae). */
export function clearClimb(g, rows) {
  shiftHero(g, (y) => afterClear(y, rows));
  return rows;
}
