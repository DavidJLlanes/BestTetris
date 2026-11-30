import { PINBALL } from './config.js';

/** La bola golpea un bloque (de la pila o de tu pieza): se enciende y suma con el multiplicador, si no acaba de puntuar. */
export function bumpBlock(g, x, y, type = g.board[y][x]) {
  const c = g.custom, key = `${x},${y}`;
  if (c.clock - (c.lit[key] ?? -9) < PINBALL.hitCooldown) return;
  c.lit[key] = c.clock;
  const points = PINBALL.hitPoints * g.level * c.mult;
  g.score += points;
  g.stats.hits = (g.stats.hits || 0) + 1;
  g.emit('pinHit', { x, y, type, points, mult: c.mult, count: g.stats.hits });
}
