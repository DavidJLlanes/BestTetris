import { SNAKE } from './config.js';
import { chooseStep } from './chooseStep.js';
import { crashSnake } from './crashSnake.js';
import { eatAstro } from './eatAstro.js';

/** La serpiente avanza una casilla: come si hay astro, crece si le toca y choca si no tiene salida. */
export function stepSnake(g) {
  const c = g.custom, s = c.snake, to = chooseStep(g, s);
  if (!to) { crashSnake(g); return; }
  const [hx, hy] = s.body[0];
  s.prev = s.body.map((p) => p.slice());
  s.dir = [to.x - hx, to.y - hy];
  s.body.unshift([to.x, to.y]);
  if (s.route && s.route[0] === to) s.route = s.route.slice(1);
  const i = c.astros.findIndex((a) => a.x === to.x && a.y === to.y);
  if (i >= 0) eatAstro(g, i);
  if (c.grow > 0 && s.body.length <= SNAKE.maxLen) { c.grow--; s.prev.push(s.prev[s.prev.length - 1].slice()); } else s.body.pop();
  if (s.body.length > SNAKE.maxLen) s.body.length = SNAKE.maxLen;
  g.stats.snakeMax = Math.max(g.stats.snakeMax || 0, s.body.length);
}
