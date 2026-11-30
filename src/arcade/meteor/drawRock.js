import { view } from '../../render/view.js';
import { HIDDEN } from '../../config/board.js';

/** Roca del meteorito: un polígono irregular (siempre el mismo para cada uno) con cráteres y borde encendido. */
export function drawRock(ctx, m, now, calm) {
  const cell = view.cell, r = 0.4 * cell, cx = m.x * cell, cy = (m.y - HIDDEN) * cell;
  const a0 = m.spin + (calm ? 0 : now / 900), n = 8;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(a0);
  ctx.beginPath();
  for (let i = 0; i < n; i++) {
    const k = 0.78 + 0.22 * (((m.shape >> i) & 3) / 3), t = (i / n) * Math.PI * 2;
    ctx.lineTo(Math.cos(t) * r * k, Math.sin(t) * r * k);
  }
  ctx.closePath();
  const grad = ctx.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.1, 0, 0, r);
  grad.addColorStop(0, '#8a6a5c');
  grad.addColorStop(1, '#3a2630');
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.lineWidth = cell * 0.05;
  ctx.strokeStyle = '#ffb070';
  ctx.stroke();
  ctx.fillStyle = 'rgba(20,10,20,.45)';
  for (const [x, y, s] of [[0.25, -0.1, 0.17], [-0.2, 0.25, 0.12], [-0.1, -0.3, 0.09]]) {
    ctx.beginPath();
    ctx.arc(x * r * 1.6, y * r * 1.6, s * r * 1.6, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
