import { drawOrb } from '../render/drawOrb.js';
import { TOTAL } from '../../config/board.js';
import { drawRock } from './drawRock.js';

/** Meteoritos con su cola de fuego. Los que están a punto de chocar laten en rojo. */
export function drawMeteors(ctx, g, now, calm) {
  const trail = calm ? 2 : 8;
  for (const m of g.custom.meteors) {
    for (let i = Math.min(trail, m.trail.length) - 1; i >= 1; i--) {
      const k = 1 - i / trail;
      drawOrb(ctx, m.trail[i][0], m.trail[i][1], 0.32 * (0.4 + 0.6 * k), i < 3 ? '#ffd34f' : '#ff7b3d', 0.4 * k);
    }
    const near = m.y > TOTAL - 7 && !calm ? 0.5 + 0.5 * Math.sin(now / 90) : 0;
    drawOrb(ctx, m.x, m.y, 0.42 + near * 0.08, near ? '#ff3355' : '#ff7b3d', 0.55 + near * 0.3);
    drawRock(ctx, m, now, calm);
  }
}
