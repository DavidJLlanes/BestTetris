import { COLS, HIDDEN } from '../../config/board.js';
import { FROG, sinkSpeed } from './config.js';

/** Pieza flotante nueva: entra por arriba (o a la altura y dada) y va bajando mientras se mece de lado. */
export function spawnLeaf(g, y = HIDDEN - 0.9) {
  const c = g.custom, w = FROG.widths[Math.floor(g.random() * FROG.widths.length)];
  const [lo, hi] = FROG.drift, speed = lo + g.random() * (hi - lo);
  const leaf = { id: c.nextId++, x: g.random() * (COLS - w), y, w, vx: g.random() < 0.5 ? -speed : speed, vy: sinkSpeed(g.level), age: 0 };
  c.leaves.push(leaf);
  return leaf;
}
