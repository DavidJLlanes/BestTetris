import { CLIMB } from './config.js';
import { placeStar } from './placeStar.js';

/** El héroe alcanza la estrella: puntos (más cuanto antes llegue) y aparece otra más arriba o más lejos. */
export function reachStar(g) {
  const c = g.custom, s = c.star;
  const points = (CLIMB.starPoints + CLIMB.timePoints * Math.ceil(s.t)) * g.level;
  g.score += points;
  g.stats.stars = (g.stats.stars || 0) + 1;
  g.emit('starReach', { x: s.x, y: s.y, points, count: g.stats.stars });
  placeStar(g);
}
