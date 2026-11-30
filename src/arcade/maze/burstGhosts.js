import { MAZE } from './config.js';

/** Disuelve los fantasmas que cumplen test (todos si no se indica): puntos por cada uno. */
export function burstGhosts(g, by, test = () => true) {
  const c = g.custom, gone = c.ghosts.filter(test);
  if (!gone.length) return 0;
  c.ghosts = c.ghosts.filter((h) => !gone.includes(h));
  const points = MAZE.ghostPoints * gone.length * g.level;
  g.score += points;
  g.stats.ghosts = (g.stats.ghosts || 0) + gone.length;
  g.emit('ghostBurst', { ghosts: gone.map((h) => ({ x: h.x, y: h.y })), by, points });
  return gone.length;
}
