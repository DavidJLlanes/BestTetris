import { view } from '../../render/view.js';
import { HIDDEN } from '../../config/board.js';

/** Puntos de luz por el camino que piensa seguir un personaje (más tenues cuanto más lejos). */
export function routeDots(ctx, route, color, now, max = 14) {
  if (!route || !route.length) return;
  const cell = view.cell, n = Math.min(max, route.length);
  ctx.fillStyle = color;
  for (let i = 0; i < n; i++) {
    const p = route[i], k = 1 - i / (n + 2);
    const pulse = 0.5 + 0.5 * Math.sin(now / 180 - i * 0.7);
    ctx.globalAlpha = 0.18 + 0.3 * k * pulse;
    ctx.beginPath();
    ctx.arc((p.x + 0.5) * cell, (p.y - HIDDEN + 0.5) * cell, cell * (0.06 + 0.03 * k), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}
