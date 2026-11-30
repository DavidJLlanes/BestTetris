import { payOwedRows } from '../shared/raiseWith.js';
import { shiftHero } from './shiftHero.js';
import { settleHero } from './settleHero.js';
import { routeHero } from './routeHero.js';
import { startMove } from './startMove.js';
import { touchStar } from './touchStar.js';
import { reachStar } from './reachStar.js';
import { fadeStar } from './fadeStar.js';

/** Un paso de Plataformas: el reloj de la estrella, el héroe acabando su movimiento y eligiendo el siguiente. */
export function tickClimb(g, dt) {
  const c = g.custom, h = c.hero, s = c.star;
  h.land = Math.max(0, h.land - dt);
  if (s) s.age += dt;
  if (g.clearing) return;
  payOwedRows(g, (dy) => shiftHero(g, (y) => y + dy));
  if (g.over) return;
  if ((s.t -= dt) <= 0) { fadeStar(g); return; }
  if (h.t < h.dur) {
    h.t += dt;
    if (h.t < h.dur) return;
    if (h.kind !== 'walk') { h.land = 0.18; g.emit('heroLand', { x: h.x, y: h.y, kind: h.kind }); }
  }
  if (touchStar(s, h.x, h.y)) { reachStar(g); return; }
  if (settleHero(g)) return;
  const { path, reached } = routeHero(g, h, s);
  c.route = path;
  c.reachable = reached;
  if (path.length) startMove(g, path[0]);
  else Object.assign(h, { fx: h.x, fy: h.y, kind: 'walk', t: 0, dur: 0.2 }); // espera un momento antes de volver a mirar
}
