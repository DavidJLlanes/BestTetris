import { METEOR } from './config.js';
import { inSights } from './inSights.js';
import { shootMeteor } from './shootMeteor.js';

/** El cañón dispara solo en cuanto tiene un meteorito encima y está cargado. */
export function fireCannon(g) {
  const k = g.custom.cannon;
  if (k.cool > 0) return;
  const m = inSights(g);
  if (!m) return;
  k.cool = METEOR.reload;
  k.kick = 1;
  shootMeteor(g, m, k.x, METEOR.shotPoints * g.level);
}
