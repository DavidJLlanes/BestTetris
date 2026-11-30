import { view } from '../../render/view.js';
import { HIDDEN } from '../../config/board.js';
import { drawOrb } from '../render/drawOrb.js';

/** Rayos del cañón: una línea blanca con halo cian que se apaga enseguida, y un destello donde da. */
export function drawBeams(ctx, g) {
  const cell = view.cell;
  ctx.save();
  ctx.lineCap = 'round';
  for (const b of g.custom.beams) {
    const k = 1 - b.t / b.life;
    const x0 = b.x0 * cell, y0 = (b.y0 - HIDDEN) * cell, x1 = b.x1 * cell, y1 = (b.y1 - HIDDEN) * cell;
    for (const [w, color, a] of [[0.34, '#46e6ff', 0.35], [0.12, '#ffffff', 0.95]]) {
      ctx.globalAlpha = a * k;
      ctx.strokeStyle = color;
      ctx.lineWidth = cell * w * (0.6 + 0.4 * k);
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();
    }
    drawOrb(ctx, b.x1, b.y1, 0.5 * k + 0.1, '#ffffff', k);
  }
  ctx.restore();
}
