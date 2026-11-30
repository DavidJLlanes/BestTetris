import { view } from '../../render/view.js';
import { HIDDEN } from '../../config/board.js';
import { roundRect } from '../../render/roundRect.js';
import { drawOrb } from '../render/drawOrb.js';

/** El cañón, montado sobre la pila, con su línea de tiro tenue hacia arriba y el retroceso al disparar. */
export function drawCannon(ctx, g, now, calm) {
  const cell = view.cell, k = g.custom.cannon, x = k.x * cell, base = (k.y - HIDDEN) * cell;
  const ready = k.cool <= 0, recoil = k.kick * cell * 0.12;
  if (!g.over) { // línea de tiro
    ctx.save();
    ctx.globalAlpha = ready ? 0.22 + (calm ? 0 : 0.08 * Math.sin(now / 160)) : 0.1;
    ctx.fillStyle = '#46e6ff';
    ctx.fillRect(x - cell * 0.03, 0, cell * 0.06, Math.max(0, base - cell * 0.6));
    ctx.restore();
  }
  drawOrb(ctx, k.x, k.y - 0.3, 0.42, '#46e6ff', ready ? 0.7 : 0.4);
  ctx.fillStyle = '#e8fbff';
  roundRect(ctx, x - cell * 0.11, base - cell * 0.62 + recoil, cell * 0.22, cell * 0.42, cell * 0.08); // cañón
  ctx.fill();
  const grad = ctx.createLinearGradient(0, base - cell * 0.34, 0, base);
  grad.addColorStop(0, '#7ff2ff');
  grad.addColorStop(1, '#1a8fb0');
  ctx.fillStyle = grad;
  roundRect(ctx, x - cell * 0.38, base - cell * 0.3, cell * 0.76, cell * 0.3, cell * 0.12); // base
  ctx.fill();
}
