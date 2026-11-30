import { view } from '../../render/view.js';
import { HIDDEN } from '../../config/board.js';
import { drawOrb } from '../render/drawOrb.js';
import { roundRect } from '../../render/roundRect.js';

/** El explorador: un pequeño viajero con capucha y farol, que se balancea al andar y parpadea tras un golpe. */
export function drawExplorer(ctx, e, now, calm) {
  if (e.hurt > 0 && Math.floor(now / 90) % 2) return;
  const cell = view.cell, moving = Math.abs(e.x - e.rx) + Math.abs(e.y - e.ry) > 0.02;
  const bob = moving && !calm ? Math.abs(Math.sin(now / 90)) * 0.06 : 0;
  const x = e.rx + 0.5, y = e.ry + 0.5 - bob;
  const cx = x * cell, cy = (y - HIDDEN) * cell, s = cell;
  drawOrb(ctx, x + e.face * 0.26, y + 0.02, 0.1, '#ffd34f', 0.95); // farol
  ctx.fillStyle = '#3dffb0';
  roundRect(ctx, cx - s * 0.22, cy - s * 0.3, s * 0.44, s * 0.56, s * 0.2); // capa
  ctx.fill();
  ctx.fillStyle = '#e9fff6';
  ctx.beginPath();
  ctx.arc(cx + e.face * 0.03 * s, cy - s * 0.08, s * 0.13, 0, Math.PI * 2); // cara
  ctx.fill();
  ctx.fillStyle = '#0b1330';
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.arc(cx + e.face * 0.06 * s + side * 0.05 * s, cy - s * 0.09, s * 0.025, 0, Math.PI * 2);
    ctx.fill();
  }
}
