import { routeDots } from '../shared/routeDots.js';
import { drawHero } from './drawHero.js';
import { drawStarGoal } from './drawStarGoal.js';

/** Capa de Plataformas: el camino de saltos previsto, la estrella con su reloj y el héroe. */
export function drawClimb(ctx, g, now, settings = {}) {
  const c = g.custom;
  if (!c.hero) return;
  if (!g.over) routeDots(ctx, c.route, c.reachable ? '#3dffb0' : '#ffd34f', now, 12);
  drawStarGoal(ctx, c.star, now, settings.calm);
  drawHero(ctx, c.hero, now, settings.calm);
}
