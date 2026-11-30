import { COLS } from '../../config/board.js';
import { findPath } from '../shared/findPath.js';
import { stackTop } from '../shared/stackTop.js';
import { inside } from '../shared/isOpen.js';
import { walkable } from './walkable.js';
import { atExit } from './atExit.js';

const DIRS = [[1, 0], [-1, 0], [0, -1], [0, 1]];

/**
 * ¿La salida ha quedado encerrada? Lo está si ni siquiera rellenando el cielo libre (las casillas
 * vacías por encima de la pila, donde aún puedes poner piezas) hay camino hasta ella: los huecos
 * tapados ya no se pueden rellenar y el explorador se quedaría esperando para siempre.
 */
export function exitSealed(g, exit = g.custom.exit) {
  const e = g.custom.explorer;
  if (!exit || !e) return false;
  const tops = Array.from({ length: COLS }, (_, x) => stackTop(g.board, x));
  const passable = (x, y) => inside(x, y) && (walkable(g, x, y) || y < tops[x]);
  const next = (n) => DIRS.map(([dx, dy]) => ({ x: n.x + dx, y: n.y + dy })).filter((m) => passable(m.x, m.y));
  return !findPath({ x: e.x, y: e.y }, next, (n) => atExit(exit, n.x, n.y), null, 400).reached;
}
