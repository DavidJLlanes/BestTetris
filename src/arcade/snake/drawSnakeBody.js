import { view } from '../../render/view.js';
import { HIDDEN } from '../../config/board.js';
import { SNAKE } from './config.js';

const trace = (ctx, pts, cell) => {
  ctx.beginPath();
  pts.forEach(([x, y], i) => (i ? ctx.lineTo(x * cell, (y - HIDDEN) * cell) : ctx.moveTo(x * cell, (y - HIDDEN) * cell)));
};

/** Cuerpo de luz: un halo ancho y suave, el trazo de color de la cabeza a la cola y un hilo blanco dentro. */
export function drawSnakeBody(ctx, pts, alpha = 1) {
  if (pts.length < 2) return;
  const cell = view.cell, [hx, hy] = pts[0], [tx, ty] = pts[pts.length - 1];
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  const grad = ctx.createLinearGradient(hx * cell, (hy - HIDDEN) * cell, tx * cell, (ty - HIDDEN) * cell);
  SNAKE.colors.forEach((c, i) => grad.addColorStop(i / (SNAKE.colors.length - 1), c));
  trace(ctx, pts, cell);
  ctx.globalAlpha = 0.16 * alpha;
  ctx.strokeStyle = grad;
  ctx.lineWidth = cell * 0.95;
  ctx.stroke();
  ctx.globalAlpha = 0.95 * alpha;
  ctx.lineWidth = cell * 0.5;
  ctx.stroke();
  ctx.globalAlpha = 0.55 * alpha;
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = cell * 0.13;
  ctx.stroke();
  ctx.restore();
}
