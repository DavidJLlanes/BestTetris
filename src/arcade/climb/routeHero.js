import { findPath } from '../shared/findPath.js';
import { pieceCellSet } from '../shared/pieceCellSet.js';
import { heroMoves } from './heroMoves.js';
import { touchStar } from './touchStar.js';

/** Camino de saltos hasta la estrella; si aún no se puede, al sitio más cercano a ella. */
export function routeHero(g, hero, star) {
  const set = pieceCellSet(g);
  const score = (n) => Math.hypot(n.x - star.x, (n.y - star.y) * 1.2);
  return findPath({ x: hero.x, y: hero.y }, (n) => heroMoves(g, n, set), (n) => touchStar(star, n.x, n.y), score, 500);
}
