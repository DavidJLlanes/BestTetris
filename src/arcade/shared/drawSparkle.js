import { view } from '../../render/view.js';
import { HIDDEN } from '../../config/board.js';

/** Destello de n puntas centrado en (x, y) en celdas; r = radio en celdas, a = giro en radianes. */
export function drawSparkle(ctx, x, y, r, color, a = 0, points = 4, inner = 0.32, alpha = 1) {
  const cell = view.cell, cx = x * cell, cy = (y - HIDDEN) * cell, R = r * cell;
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const rr = i % 2 ? R * inner : R, t = a + (i * Math.PI) / points - Math.PI / 2;
    ctx.lineTo(cx + Math.cos(t) * rr, cy + Math.sin(t) * rr);
  }
  ctx.closePath();
  ctx.fill();
  ctx.globalAlpha = 1;
}
