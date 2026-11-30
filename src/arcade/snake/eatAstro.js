import { SNAKE } from './config.js';
import { spawnAstro } from './spawnAstro.js';

/** La cabeza llega a un astro: puntos (más cuanto más larga), crece una casilla y sale otro astro. */
export function eatAstro(g, i) {
  const c = g.custom, a = c.astros.splice(i, 1)[0], len = c.snake.body.length;
  const points = (SNAKE.astroPoints + SNAKE.astroPerLen * len) * g.level;
  g.score += points;
  g.stats.astros = (g.stats.astros || 0) + 1;
  c.grow += 1;
  g.emit('astroEat', { x: a.x, y: a.y, points, len, count: g.stats.astros });
  spawnAstro(g);
}
