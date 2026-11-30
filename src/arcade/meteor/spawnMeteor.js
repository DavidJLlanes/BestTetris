import { HIDDEN } from '../../config/board.js';
import { METEOR, fallSpeed } from './config.js';

/** Un meteorito nuevo entra por arriba con algo de deriva lateral; cada uno tiene su forma y su giro. */
export function spawnMeteor(g) {
  const c = g.custom, r = METEOR.radius;
  const x = r + 0.2 + g.random() * (10 - 2 * r - 0.4);
  const vx = (g.random() - 0.5) * 2 * METEOR.drift;
  const m = { id: c.nextId++, x, y: HIDDEN - 0.6, vx, vy: fallSpeed(g.level), age: 0, spin: g.random() * 6, shape: Math.floor(g.random() * 1000), trail: [] };
  c.meteors.push(m);
  g.emit('meteorSpawn', { x });
  return m;
}
