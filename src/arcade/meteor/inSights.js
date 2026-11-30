import { HIDDEN } from '../../config/board.js';
import { METEOR } from './config.js';

/** Meteorito más bajo que está en la línea de tiro del cañón (o null). */
export function inSights(g) {
  const k = g.custom.cannon, reach = METEOR.radius + 0.25;
  let best = null;
  for (const m of g.custom.meteors) {
    if (m.y < HIDDEN - 0.2 || Math.abs(m.x - k.x) > reach) continue;
    if (!best || m.y > best.y) best = m;
  }
  return best;
}
