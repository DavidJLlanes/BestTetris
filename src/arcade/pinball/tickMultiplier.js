import { linesDelta } from '../shared/linesDelta.js';
import { PINBALL } from './config.js';

/**
 * Las líneas cargan el multiplicador: para pasar de ×n a ×n+1 hacen falta n líneas seguidas (×8
 * cuesta 28), y cada línea le da cuerda. Si se acaba el tiempo, baja de uno en uno.
 */
export function tickMultiplier(g, dt) {
  const c = g.custom, n = linesDelta(g);
  if (n > 0) {
    const before = c.mult;
    c.charge = (c.charge || 0) + n;
    while (c.mult < PINBALL.multMax && c.charge >= c.mult) { c.charge -= c.mult; c.mult += 1; }
    if (c.mult >= PINBALL.multMax) c.charge = 0;
    c.multT = PINBALL.multTime;
    g.stats.multMax = Math.max(g.stats.multMax || 1, c.mult);
    if (c.mult > before) g.emit('pinMult', { mult: c.mult, lines: n });
    return;
  }
  if (c.mult <= 1) return;
  c.multT -= dt;
  if (c.multT > 0) return;
  c.mult -= 1;
  c.charge = 0;
  c.multT = c.mult > 1 ? PINBALL.multStep : 0;
  g.emit('pinMultDown', { mult: c.mult });
}
