import { view } from '../../render/view.js';

/** La orilla de arriba: una franja verde que respira y unas flores de luz, la meta de la rana. */
export function drawBank(ctx, now, calm) {
  const cell = view.cell, w = cell * 10, breathe = calm ? 0.5 : 0.5 + 0.5 * Math.sin(now / 700);
  ctx.save();
  const grad = ctx.createLinearGradient(0, 0, 0, cell * 1.1);
  grad.addColorStop(0, `rgba(61,255,176,${0.32 + breathe * 0.12})`);
  grad.addColorStop(1, 'rgba(61,255,176,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, cell * 1.1);
  ctx.fillStyle = '#3dffb0';
  ctx.globalAlpha = 0.8;
  ctx.fillRect(0, 0, w, cell * 0.06);
  for (const x of [1.2, 4.6, 8.3]) {
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 + (calm ? 0 : now / 2400);
      ctx.fillStyle = '#ffd0f4';
      ctx.beginPath();
      ctx.arc(x * cell + Math.cos(a) * cell * 0.11, cell * 0.24 + Math.sin(a) * cell * 0.11, cell * 0.07, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#ffd34f';
    ctx.beginPath(); ctx.arc(x * cell, cell * 0.24, cell * 0.06, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}
