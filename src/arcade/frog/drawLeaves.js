import { view } from '../../render/view.js';
import { HIDDEN } from '../../config/board.js';
import { roundRect } from '../../render/roundRect.js';
import { drawOrb } from '../render/drawOrb.js';
import { FROG } from './config.js';
import { leafGap } from './leafGap.js';

/**
 * Piezas flotantes: hojas de luz con nervio y bloques marcados. Las que están a punto de posarse
 * en la pila se vuelven color piedra y laten, para avisar de que se van a petrificar.
 */
export function drawLeaves(ctx, g, now, calm) {
  const cell = view.cell;
  for (const leaf of g.custom.leaves) {
    const gap = leafGap(g, leaf), warn = gap < FROG.danger ? 1 - gap / FROG.danger : 0;
    const born = Math.min(1, leaf.age / 0.4), beat = warn && !calm ? 0.5 + 0.5 * Math.sin(now / 90) : 0;
    const x = leaf.x * cell, y = (leaf.y - HIDDEN) * cell, w = leaf.w * cell, h = cell;
    for (let i = 0; i < leaf.w; i++) drawOrb(ctx, leaf.x + i + 0.5, leaf.y + 0.55, 0.42, warn ? '#ffb070' : '#3dffb0', (0.28 + beat * 0.3) * born);
    ctx.save();
    ctx.globalAlpha = born;
    const grad = ctx.createLinearGradient(0, y, 0, y + h);
    grad.addColorStop(0, warn ? '#c9b9a8' : '#9dffd6');
    grad.addColorStop(1, warn ? '#6d5f58' : '#1fae7a');
    ctx.fillStyle = grad;
    roundRect(ctx, x + cell * 0.06, y + cell * 0.12, w - cell * 0.12, h - cell * 0.2, cell * 0.38);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.55)';
    ctx.lineWidth = cell * 0.05;
    ctx.beginPath(); // nervio central
    ctx.moveTo(x + cell * 0.3, y + h * 0.5);
    ctx.lineTo(x + w - cell * 0.3, y + h * 0.5);
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,.35)';
    for (let i = 1; i < leaf.w; i++) { ctx.beginPath(); ctx.arc(x + i * cell, y + h * 0.5, cell * 0.06, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore();
  }
}
