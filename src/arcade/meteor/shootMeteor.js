import { METEOR } from './config.js';

/** Derriba un meteorito con un rayo que sale del cañón (desde fromX, a la altura del cañón). */
export function shootMeteor(g, m, fromX, points, salvo = false) {
  const c = g.custom;
  c.meteors = c.meteors.filter((o) => o !== m);
  c.beams.push({ x0: fromX, y0: c.cannon.y - 0.55, x1: m.x, y1: m.y, t: 0, life: METEOR.beamLife * (salvo ? 1.6 : 1) });
  g.score += points;
  g.stats.meteors = (g.stats.meteors || 0) + 1;
  g.emit('meteorShot', { x: m.x, y: m.y, points, count: g.stats.meteors, salvo });
}
