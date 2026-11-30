import { HIDDEN } from '../../config/board.js';
import { raiseWith } from '../shared/raiseWith.js';
import { shiftSnake } from './shiftSnake.js';
import { spawnAstro } from './spawnAstro.js';

/** Sube n filas de roca: la serpiente y los astros suben con su tablero; los que se salen, renacen. */
export function raiseSnake(g, n = 1) {
  raiseWith(g, n, (dy) => shiftSnake(g, (y) => y + dy));
  const c = g.custom, lost = c.astros.filter((a) => a.y < HIDDEN + 1).length;
  c.astros = c.astros.filter((a) => a.y >= HIDDEN + 1);
  for (let i = 0; i < lost && !g.over; i++) spawnAstro(g);
}
