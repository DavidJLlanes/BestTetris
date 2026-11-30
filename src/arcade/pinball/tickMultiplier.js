import { linesDelta } from '../shared/linesDelta.js';
import { PINBALL } from './config.js';

/** Cada línea sube el multiplicador (hasta ×8) y le da cuerda; si se acaba el tiempo, baja de uno en uno. */
export function tickMultiplier(g, dt) {
  const c = g.custom, n = linesDelta(g);
  if (n > 0) {
    c.mult = Math.min(PINBALL.multMax, c.mult + n);
    c.multT = PINBALL.multTime;
    g.stats.multMax = Math.max(g.stats.multMax || 1, c.mult);
    g.emit('pinMult', { mult: c.mult, lines: n });
    return;
  }
  if (c.mult <= 1) return;
  c.multT -= dt;
  if (c.multT > 0) return;
  c.mult -= 1;
  c.multT = c.mult > 1 ? PINBALL.multStep : 0;
  g.emit('pinMultDown', { mult: c.mult });
}
