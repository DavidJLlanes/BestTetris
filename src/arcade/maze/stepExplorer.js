import { routeTo } from './routeTo.js';

/** Un paso del explorador por su camino. Devuelve true si ya ha llegado a la salida. */
export function stepExplorer(g) {
  const c = g.custom, e = c.explorer;
  const { path, reached } = routeTo(g, e, c.exit);
  c.route = path;
  c.reachable = reached;
  if (reached && !path.length) return true;
  const to = path[0];
  if (!to) { e.idle += 1; return false; }
  e.face = to.x > e.x ? 1 : to.x < e.x ? -1 : e.face;
  e.x = to.x;
  e.y = to.y;
  e.idle = 0;
  c.route = path.slice(1);
  g.emit('explorerStep', { x: e.x, y: e.y });
  return reached && path.length === 1;
}
