import { drawLit } from './drawLit.js';
import { drawFlippers } from './drawFlippers.js';
import { drawBall } from './drawBall.js';
import { drawMultiplier } from './drawMultiplier.js';
import { drawDrain } from './drawDrain.js';

/** Capa de Pinball: parachoques encendidos, desagüe, flippers, la bola y el multiplicador. */
export function drawPinball(ctx, g, now, settings = {}) {
  if (!g.custom.flippers) return;
  drawLit(ctx, g);
  if (!g.over) drawDrain(ctx, g, now, settings.calm);
  drawFlippers(ctx, g);
  drawBall(ctx, g, now, settings.calm);
  drawMultiplier(ctx, g, now, settings.calm);
}
