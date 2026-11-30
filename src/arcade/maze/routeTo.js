import { findPath } from '../shared/findPath.js';
import { walkable } from './walkable.js';
import { atExit } from './atExit.js';

const DIRS = [[1, 0], [-1, 0], [0, -1], [0, 1]];

/** Bloques vecinos a los que se puede pasar desde n. */
export const walkSteps = (g) => (n) => DIRS.map(([dx, dy]) => ({ x: n.x + dx, y: n.y + dy })).filter((m) => walkable(g, m.x, m.y));

/**
 * Camino del explorador por los bloques hasta la salida. Si todavía no hay camino, va al bloque
 * más cercano a la salida y espera allí a que le construyas el resto.
 */
export function routeTo(g, from, exit) {
  const goal = (n) => atExit(exit, n.x, n.y);
  const score = (n) => Math.abs(n.x - exit.x) + Math.abs(n.y - exit.y) * 1.01;
  return findPath({ x: from.x, y: from.y }, walkSteps(g), goal, score, 300);
}
