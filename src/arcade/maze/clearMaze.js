import { afterClear } from '../shared/afterClear.js';
import { shiftMaze } from './shiftMaze.js';

/** Al quitar filas completas, el explorador y la salida bajan con lo que tienen debajo. */
export function clearMaze(g, rows) {
  shiftMaze(g, (y) => afterClear(y, rows));
  return rows;
}
