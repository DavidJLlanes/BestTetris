import { drawOrb } from '../render/drawOrb.js';
import { HIDDEN } from '../../config/board.js';
import { PINBALL } from './config.js';

/** La bola plateada con su estela, o el aviso de por dónde caerá la siguiente. */
export function drawBall(ctx, g, now, calm) {
  const c = g.custom, b = c.ball, r = PINBALL.radius;
  if (!b) {
    if (g.over) return;
    const k = 0.5 + 0.5 * Math.sin(now / 90);
    drawOrb(ctx, c.dropX, HIDDEN + 0.6, r * (0.6 + 0.3 * k), '#e8f4ff', 0.25 + 0.3 * k);
    return;
  }
  const trail = calm ? 2 : PINBALL.trail;
  for (let i = Math.min(trail, b.trail.length) - 1; i >= 1; i--) {
    const k = 1 - i / trail;
    drawOrb(ctx, b.trail[i][0], b.trail[i][1], r * (0.4 + 0.5 * k), '#ff9df0', 0.3 * k);
  }
  const pop = Math.max(0, 1 - b.age * 4);
  drawOrb(ctx, b.x, b.y, r * (1.15 + pop * 0.8), '#ffffff', 1);
  drawOrb(ctx, b.x - r * 0.3, b.y - r * 0.35, r * 0.35, '#ffffff', 0.9);
}
