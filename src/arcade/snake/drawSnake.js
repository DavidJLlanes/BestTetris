import { drawOrb } from '../render/drawOrb.js';
import { routeDots } from '../shared/routeDots.js';
import { drawAstros } from './drawAstros.js';
import { drawSnakeBody } from './drawSnakeBody.js';
import { drawSnakeHead } from './drawSnakeHead.js';
import { snakePoints } from './snakePoints.js';

/** Capa de Serpiente estelar: astros, camino previsto, restos de un choque y la serpiente. */
export function drawSnake(ctx, g, now, settings = {}) {
  const c = g.custom;
  if (!c.astros) return;
  drawAstros(ctx, c.astros, now, settings.calm);
  if (c.wreck) {
    const k = 1 - c.wreck.t / 1.2;
    for (const [x, y] of c.wreck.cells) drawOrb(ctx, x + 0.5, y + 0.5, 0.22 + (1 - k) * 0.2, '#ff3355', k * 0.8);
  }
  const s = c.snake;
  if (!s) return;
  if (!g.over) routeDots(ctx, s.route, '#9dff5c', now, 10);
  const pts = snakePoints(s);
  drawSnakeBody(ctx, pts, g.over ? 0.4 : 1);
  drawSnakeHead(ctx, s, pts[0]);
}
