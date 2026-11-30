import { COLS, HIDDEN } from '../../config/board.js';
import { stackTop } from '../shared/stackTop.js';
import { MAZE } from './config.js';
import { exitSealed } from './exitSealed.js';

/** Un sitio para la salida: flotando unas filas por encima de la pila en la columna x. */
function spot(g, x) {
  const [lo, hi] = MAZE.exitAbove;
  const rise = lo + Math.floor(g.random() * (hi - lo + 1));
  return { x, y: Math.max(HIDDEN + 3, stackTop(g.board, x) - rise), age: 0 };
}

/**
 * Salida nueva flotando unas filas por encima de la pila, preferiblemente al otro lado del explorador
 * y nunca en un sitio al que ya no se pueda llegar construyendo.
 */
export function placeExit(g) {
  const c = g.custom, e = c.explorer;
  const cols = Array.from({ length: COLS }, (_, x) => x);
  const far = cols.filter((x) => Math.abs(x - e.x) >= 4);
  const pool = far.length ? far : cols;
  let exit = spot(g, pool[Math.floor(g.random() * pool.length)]);
  for (let i = 0; i < 12 && exitSealed(g, exit); i++) exit = spot(g, (i < 6 ? pool : cols)[Math.floor(g.random() * (i < 6 ? pool : cols).length)]);
  c.exit = exit;
  c.sealedT = 0;
  g.emit('exitOpen', { x: exit.x, y: exit.y });
}
