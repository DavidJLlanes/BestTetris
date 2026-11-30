import { afterClear } from '../shared/afterClear.js';
import { shiftSnake } from './shiftSnake.js';

/** Al quitar filas completas, la serpiente y los astros bajan con lo que tienen debajo. */
export function clearSnake(g, rows) {
  shiftSnake(g, (y) => afterClear(y, rows));
  return rows;
}
