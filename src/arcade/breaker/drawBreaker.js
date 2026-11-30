import { drawOrb } from '../render/drawOrb.js';
import { BREAKER } from './config.js';
import { HIDDEN } from '../../config/board.js';
import { stackTop } from '../shared/stackTop.js';
import { drawRiseBar } from '../shared/drawRiseBar.js';

const COLOR = '#46e6ff';

/** Las bolas con su estela de luz. Con «Reducir efectos» la estela se acorta a casi nada. */
export function drawBreaker(ctx, g, now, settings = {}) {
  const c = g.custom, r = BREAKER.radius;
  if (!c.balls) return;
  drawRiseBar(ctx, g, COLOR, now, settings.calm);
  const trail = settings.calm ? 2 : BREAKER.trail;
  for (const b of c.balls) {
    for (let i = Math.min(trail, b.trail.length) - 1; i >= 1; i--) {
      const k = 1 - i / trail;
      drawOrb(ctx, b.trail[i][0], b.trail[i][1], r * (0.45 + 0.5 * k), COLOR, 0.35 * k);
    }
    const pop = Math.max(0, 1 - b.age * 4); // al salir, la bola nace con un destello
    drawOrb(ctx, b.x, b.y, r * (1 + pop * 0.8), COLOR, 1);
  }
  if (!c.balls.length && !g.over) {
    const k = 0.5 + 0.5 * Math.sin(now / 90); // aviso de que viene bola nueva
    const x = c.launchCol + 0.5, y = Math.max(HIDDEN + 2, stackTop(g.board, c.launchCol) - 1.5);
    drawOrb(ctx, x, y, r * (0.6 + k * 0.3), COLOR, 0.25 + k * 0.3);
  }
}
