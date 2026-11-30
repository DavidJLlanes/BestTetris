import { SNAKE } from './config.js';

/** Cada línea alarga la serpiente y da puntos según lo larga que ya es. */
export function growByLines(g, lines) {
  const c = g.custom, s = c.snake;
  if (!s) return;
  const len = s.body.length, points = SNAKE.linePoints * lines * len * g.level;
  c.grow = Math.min(SNAKE.maxLen - len, c.grow + lines * SNAKE.growPerLine);
  g.score += points;
  g.emit('snakeGrow', { lines, len: len + c.grow, points, x: s.body[0][0], y: s.body[0][1] });
}
