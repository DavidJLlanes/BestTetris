import { linesDelta } from '../shared/linesDelta.js';
import { FROG } from './config.js';
import { leafGap } from './leafGap.js';

/** Cada línea deshace una pieza flotante de las que están a punto de petrificarse (la más baja primero). */
export function popByLines(g) {
  const n = linesDelta(g), c = g.custom;
  if (n <= 0) return;
  const gone = c.leaves.filter((l) => leafGap(g, l) < FROG.danger).sort((a, b) => leafGap(g, a) - leafGap(g, b)).slice(0, n);
  if (!gone.length) return;
  c.leaves = c.leaves.filter((l) => !gone.includes(l));
  const points = FROG.popPoints * g.level * gone.length;
  g.score += points;
  g.emit('leafPop', { leaves: gone.map((l) => ({ x: l.x + l.w / 2, y: l.y + 0.5, w: l.w })), points });
}
