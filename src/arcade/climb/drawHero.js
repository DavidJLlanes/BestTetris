import { view } from '../../render/view.js';
import { HIDDEN } from '../../config/board.js';
import { drawOrb } from '../render/drawOrb.js';
import { roundRect } from '../../render/roundRect.js';
import { heroPos } from './heroPos.js';

/** El héroe: un cubito de luz con visera que se estira al saltar y se aplasta al caer. */
export function drawHero(ctx, h, now, calm) {
  const cell = view.cell, p = heroPos(h);
  const air = h.kind !== 'walk' && h.t < h.dur;
  const squash = calm ? 0 : h.land > 0 ? h.land / 0.18 * 0.22 : air ? -0.12 : 0;
  const w = cell * 0.62 * (1 + squash), ht = cell * 0.66 * (1 - squash);
  const cx = (p.x + 0.5) * cell, bottom = (p.y + 1 - HIDDEN) * cell - cell * 0.04;
  drawOrb(ctx, p.x + 0.5, p.y + 0.6, 0.3, '#3dffb0', 0.45);
  const grad = ctx.createLinearGradient(0, bottom - ht, 0, bottom);
  grad.addColorStop(0, '#b9ffe4');
  grad.addColorStop(1, '#22d39a');
  ctx.fillStyle = grad;
  roundRect(ctx, cx - w / 2, bottom - ht, w, ht, cell * 0.16);
  ctx.fill();
  ctx.fillStyle = '#0b1330'; // visera
  roundRect(ctx, cx - w * 0.36 + h.face * w * 0.06, bottom - ht * 0.78, w * 0.72, ht * 0.32, cell * 0.08);
  ctx.fill();
  const blink = calm || Math.floor(now / 140) % 22 ? 1 : 0.2;
  ctx.fillStyle = '#ffffff';
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.ellipse(cx + h.face * w * 0.1 + side * w * 0.16, bottom - ht * 0.62, cell * 0.045, cell * 0.06 * blink, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}
