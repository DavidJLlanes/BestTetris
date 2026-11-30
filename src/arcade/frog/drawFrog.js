import { view } from '../../render/view.js';
import { HIDDEN } from '../../config/board.js';
import { drawOrb } from '../render/drawOrb.js';
import { frogPos } from './frogPos.js';

/** La rana: cuerpo verde con barriga clara y dos ojos saltones; se estira en el aire y se aplasta al caer. */
export function drawFrog(ctx, g, now, calm) {
  const f = g.custom.frog;
  if (!f) return;
  const cell = view.cell, p = frogPos(g, f), air = f.hop && f.hop.target.kind !== 'fall';
  const squash = calm ? 0 : f.land > 0 ? (f.land / 0.18) * 0.22 : air ? -0.15 : 0;
  const pop = Math.min(1, f.born / 0.3);
  const w = cell * 0.78 * (1 + squash) * pop, h = cell * 0.56 * (1 - squash) * pop;
  const cx = (p.x) * cell, bottom = (p.y + 1 - HIDDEN) * cell - cell * 0.04;
  drawOrb(ctx, p.x, p.y + 0.65, 0.32, '#5cff9d', 0.4);
  ctx.save();
  const grad = ctx.createLinearGradient(0, bottom - h, 0, bottom);
  grad.addColorStop(0, '#8dffb6');
  grad.addColorStop(1, '#1fb86a');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.ellipse(cx, bottom - h / 2, w / 2, h / 2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e9ffd8'; // barriga
  ctx.beginPath();
  ctx.ellipse(cx + f.face * w * 0.06, bottom - h * 0.32, w * 0.26, h * 0.26, 0, 0, Math.PI * 2);
  ctx.fill();
  const blink = calm || Math.floor(now / 150) % 24 ? 1 : 0.15;
  for (const side of [-1, 1]) {
    const ex = cx + side * w * 0.24 + f.face * w * 0.04, ey = bottom - h * 0.95;
    ctx.fillStyle = '#6dfaa4';
    ctx.beginPath(); ctx.arc(ex, ey, cell * 0.13 * pop, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.ellipse(ex, ey, cell * 0.09 * pop, cell * 0.09 * blink * pop, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#0b1330';
    ctx.beginPath(); ctx.arc(ex + f.face * cell * 0.025, ey, cell * 0.045 * blink * pop, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}
