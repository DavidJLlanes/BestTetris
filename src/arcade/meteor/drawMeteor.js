import { drawMeteors } from './drawMeteors.js';
import { drawBeams } from './drawBeams.js';
import { drawCannon } from './drawCannon.js';

/** Capa de Lluvia de meteoritos: el cañón con su línea de tiro, las rocas que caen y los rayos. */
export function drawMeteor(ctx, g, now, settings = {}) {
  const c = g.custom;
  if (!c.cannon) return;
  drawCannon(ctx, g, now, settings.calm);
  drawMeteors(ctx, g, now, settings.calm);
  drawBeams(ctx, g);
}
