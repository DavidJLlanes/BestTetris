import { view } from '../../render/view.js';
import { FONT } from '../../config/font.js';
import { PINBALL } from './config.js';

/** Marcador del multiplicador arriba a la derecha: «×3» con un aro que muestra el tiempo que le queda. */
export function drawMultiplier(ctx, g, now, calm) {
  const c = g.custom;
  if (c.mult <= 1) return;
  const cell = view.cell, x = cell * 9.1, y = cell * 0.95, R = cell * 0.62;
  const left = Math.max(0, Math.min(1, c.multT / PINBALL.multTime)), beat = calm ? 0 : 0.04 * Math.sin(now / 120);
  ctx.save();
  ctx.fillStyle = 'rgba(20,8,40,.72)';
  ctx.beginPath(); ctx.arc(x, y, R, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#ffd34f';
  ctx.lineWidth = cell * 0.08;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(x, y, R, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * left); ctx.stroke();
  ctx.fillStyle = '#ffffff';
  ctx.font = `800 ${Math.round(cell * (0.56 + beat))}px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(`×${c.mult}`, x, y + cell * 0.03);
  ctx.restore();
}
