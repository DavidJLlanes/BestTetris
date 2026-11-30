import { drawBank } from './drawBank.js';
import { drawLeaves } from './drawLeaves.js';
import { drawFrog } from './drawFrog.js';

/** Capa de Ranita: la orilla de arriba, las piezas flotantes y la rana. */
export function drawFrogMode(ctx, g, now, settings = {}) {
  if (!g.custom.leaves) return;
  drawBank(ctx, now, settings.calm);
  drawLeaves(ctx, g, now, settings.calm);
  drawFrog(ctx, g, now, settings.calm);
}
