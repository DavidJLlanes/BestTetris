import { view } from '../../render/view.js';
import { HIDDEN } from '../../config/board.js';
import { drawOrb } from '../render/drawOrb.js';

const COLOR = '#b06bff';

/** Fantasmas de energía: una llama violeta con estela y dos ojos que miran al explorador. */
export function drawGhosts(ctx, ghosts, e, now, calm) {
  const cell = view.cell;
  for (const h of ghosts) {
    const born = Math.min(1, h.t / 0.6), flick = calm ? 0 : Math.sin(now / 60 + h.seed) * 0.03;
    const sp = Math.hypot(h.vx || 0, h.vy || 0) || 1, tx = -(h.vx || 0) / sp, ty = -(h.vy || 1) / sp;
    for (let i = 3; i >= 1; i--) drawOrb(ctx, h.x + tx * i * 0.22, h.y + ty * i * 0.22, 0.2 - i * 0.04, COLOR, 0.35 * born);
    drawOrb(ctx, h.x, h.y, 0.3 + flick, COLOR, born);
    const dx = e.rx + 0.5 - h.x, dy = e.ry + 0.5 - h.y, d = Math.hypot(dx, dy) || 1;
    ctx.fillStyle = '#2a0f4a';
    ctx.globalAlpha = born;
    for (const side of [-1, 1]) {
      ctx.beginPath();
      ctx.ellipse((h.x + side * 0.1 + (dx / d) * 0.06) * cell, (h.y - HIDDEN - 0.02 + (dy / d) * 0.06) * cell, cell * 0.045, cell * 0.07, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
}
