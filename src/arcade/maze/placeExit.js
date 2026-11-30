import { COLS, HIDDEN } from '../../config/board.js';
import { stackTop } from '../shared/stackTop.js';
import { MAZE } from './config.js';

/** Salida nueva flotando unas filas por encima de la pila, preferiblemente al otro lado del explorador. */
export function placeExit(g) {
  const c = g.custom, e = c.explorer, [lo, hi] = MAZE.exitAbove;
  const cols = Array.from({ length: COLS }, (_, x) => x);
  const far = cols.filter((x) => Math.abs(x - e.x) >= 4);
  const pool = far.length ? far : cols;
  const x = pool[Math.floor(g.random() * pool.length)];
  const rise = lo + Math.floor(g.random() * (hi - lo + 1));
  const y = Math.max(HIDDEN + 3, stackTop(g.board, x) - rise);
  c.exit = { x, y, age: 0 };
  g.emit('exitOpen', { x, y });
}
