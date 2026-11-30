import { view } from '../../render/view.js';
import { HIDDEN } from '../../config/board.js';
import { drawOrb } from '../render/drawOrb.js';
import { SNAKE } from './config.js';

/** Cabeza: esfera de luz con dos ojos que miran hacia donde va. Al nacer, un destello. */
export function drawSnakeHead(ctx, s, [x, y]) {
  const cell = view.cell, pop = Math.max(0, 1 - s.age * 3);
  drawOrb(ctx, x, y, 0.36 * (1 + pop), SNAKE.colors[0], 1);
  const [dx, dy] = s.dir, px = -dy, py = dx; // perpendicular a la marcha
  ctx.fillStyle = '#0b1330';
  for (const side of [-1, 1]) {
    const ex = (x + dx * 0.12 + px * side * 0.13) * cell, ey = (y - HIDDEN + dy * 0.12 + py * side * 0.13) * cell;
    ctx.beginPath();
    ctx.arc(ex, ey, cell * 0.055, 0, Math.PI * 2);
    ctx.fill();
  }
}
