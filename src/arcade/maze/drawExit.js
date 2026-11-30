import { view } from '../../render/view.js';
import { HIDDEN } from '../../config/board.js';
import { drawOrb } from '../render/drawOrb.js';

const COLOR = '#3dffb0';

/** La salida: un portal de dos anillos que giran en sentidos contrarios con luz en el centro. */
export function drawExit(ctx, exit, now, calm, open) {
  if (!exit) return;
  const cell = view.cell, x = exit.x + 0.5, y = exit.y + 0.5, born = Math.min(1, exit.age / 0.5);
  const cx = x * cell, cy = (y - HIDDEN) * cell, spin = calm ? 0 : now / 700;
  const pulse = calm ? 0.5 : 0.5 + 0.5 * Math.sin(now / 260);
  drawOrb(ctx, x, y, (0.26 + pulse * 0.06) * born, COLOR, open ? 1 : 0.75);
  ctx.save();
  ctx.lineCap = 'round';
  ctx.strokeStyle = COLOR;
  for (const [r, dir, w] of [[0.46, 1, 0.09], [0.34, -1.6, 0.06]]) {
    ctx.lineWidth = cell * w;
    ctx.globalAlpha = 0.9 * born;
    for (let i = 0; i < 3; i++) {
      const a = spin * dir + (i * Math.PI * 2) / 3;
      ctx.beginPath();
      ctx.arc(cx, cy, cell * r * born, a, a + 1.25);
      ctx.stroke();
    }
  }
  if (open) { // cuando ya hay camino, un aro que se expande avisa
    const k = (now / 900) % 1;
    ctx.globalAlpha = (1 - k) * 0.6;
    ctx.lineWidth = cell * 0.05;
    ctx.beginPath();
    ctx.arc(cx, cy, cell * (0.5 + k * 0.5), 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}
