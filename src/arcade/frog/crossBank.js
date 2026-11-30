import { FROG } from './config.js';
import { placeFrog } from './placeFrog.js';

/** ¡Ha cruzado! Puntos (más por cada cruce seguido), las piezas flotantes se deshacen y vuelve a salir abajo. */
export function crossBank(g) {
  const c = g.custom, f = c.frog;
  g.stats.crossings = (g.stats.crossings || 0) + 1;
  const popped = c.leaves.map((l) => ({ x: l.x + l.w / 2, y: l.y + 0.5, w: l.w }));
  const points = (FROG.crossPoints + FROG.popPoints * popped.length) * g.level;
  g.score += points;
  c.leaves = [];
  c.spawn = 0.8;
  g.emit('frogCross', { x: f.x, y: f.y, points, count: g.stats.crossings, popped });
  placeFrog(g, Math.floor(g.random() * 10));
  c.frog.born = 0;
}
