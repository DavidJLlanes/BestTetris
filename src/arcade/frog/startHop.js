import { FROG } from './config.js';

/** Empieza un salto hacia t (o una caída si kind es 'fall'): guarda de dónde sale para animarlo. */
export function startHop(g, t) {
  const f = g.custom.frog, rows = Math.max(0, t.y - f.y);
  f.hop = { fx: f.x, fy: f.y, t: 0, dur: t.kind === 'fall' ? 0.12 + FROG.fallPerRow * rows : FROG.hop, target: t };
  f.face = t.x > f.x + 0.05 ? 1 : t.x < f.x - 0.05 ? -1 : f.face;
  if (t.kind === 'fall') return;
  g.stats.hops = (g.stats.hops || 0) + 1;
  g.score += FROG.hopPoints * g.level;
  g.emit('frogHop', { x: f.x, y: f.y, kind: t.kind });
}
