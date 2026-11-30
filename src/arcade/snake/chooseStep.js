import { isOpen } from '../shared/isOpen.js';
import { pieceCellSet } from '../shared/pieceCellSet.js';
import { findPath } from '../shared/findPath.js';
import { floodCount } from './floodCount.js';

const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1]];

/**
 * Siguiente casilla de la cabeza: el camino más corto al astro más cercano, salvo que lleve a un
 * rincón sin salida; entonces, la casilla con más espacio libre. null si está encerrada.
 * Guarda el camino previsto en s.route para dibujarlo.
 */
export function chooseStep(g, s) {
  const pieceSet = pieceCellSet(g), astros = g.custom.astros;
  const blocked = new Set(s.body.slice(0, -1).map(([x, y]) => `${x},${y}`)); // la cola se mueve
  const [hx, hy] = s.body[0];
  const next = (n) => DIRS.map(([dx, dy]) => ({ x: n.x + dx, y: n.y + dy }))
    .filter((m) => !blocked.has(`${m.x},${m.y}`) && isOpen(g, m.x, m.y, pieceSet));
  const options = next({ x: hx, y: hy });
  if (!options.length) { s.route = []; return null; }
  const goal = (n) => astros.some((a) => a.x === n.x && a.y === n.y);
  const { path, reached } = findPath({ x: hx, y: hy }, next, goal, null, 400);
  const room = (m) => floodCount(g, m.x, m.y, blocked, pieceSet, 60);
  const need = Math.min(s.body.length + 2, 24);
  if (reached && path.length && room(path[0]) >= need) { s.route = path; return path[0]; }
  // Sin astro alcanzable (o el camino es una trampa): hacia donde haya más sitio, mejor recto
  let best = null, bestRoom = -1;
  for (const m of options) {
    const r = room(m) + (m.x - hx === s.dir[0] && m.y - hy === s.dir[1] ? 0.5 : 0);
    if (r > bestRoom) { bestRoom = r; best = m; }
  }
  s.route = reached ? path : [best];
  return best;
}
