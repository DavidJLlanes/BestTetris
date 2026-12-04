import { fx } from '../fx/state.js';

/** Chispas de colores que saltan al limpiar. */
export function drawParticles(ctx) {
  if (!fx.parts.length) return;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (const p of fx.parts) {
    if (p.life < 0) continue;
    const k = p.life / p.max;
    ctx.globalAlpha = 1 - k; ctx.fillStyle = p.color;
    const s = p.s * (1 - k * 0.5);
    ctx.fillRect(p.x - s / 2, p.y - s / 2, s, s);
  }
  ctx.restore();
}
