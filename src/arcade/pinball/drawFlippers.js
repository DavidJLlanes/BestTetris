import { view } from '../../render/view.js';
import { HIDDEN } from '../../config/board.js';
import { drawOrb } from '../render/drawOrb.js';
import { PINBALL } from './config.js';
import { flipperTip } from './flipperTip.js';

/** Los dos flippers: barras de neón redondeadas con su bisagra; brillan más al golpear. */
export function drawFlippers(ctx, g) {
  const cell = view.cell;
  ctx.save();
  ctx.lineCap = 'round';
  for (const f of g.custom.flippers) {
    const tip = flipperTip(f), hot = f.t >= 0;
    const x0 = f.hx * cell, y0 = (f.hy - HIDDEN) * cell, x1 = tip.x * cell, y1 = (tip.y - HIDDEN) * cell;
    ctx.globalAlpha = hot ? 0.5 : 0.28;
    ctx.strokeStyle = '#ff3fd2';
    ctx.lineWidth = cell * (PINBALL.flipThick * 2 + 0.28);
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
    ctx.globalAlpha = 1;
    const grad = ctx.createLinearGradient(x0, y0, x1, y1);
    grad.addColorStop(0, '#ffd0f4');
    grad.addColorStop(1, '#ff3fd2');
    ctx.strokeStyle = grad;
    ctx.lineWidth = cell * PINBALL.flipThick * 2;
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
    drawOrb(ctx, f.hx, f.hy, 0.16, '#ffd34f', 0.9);
  }
  ctx.restore();
}
