import { MAZE } from './config.js';

/** Los fantasmas flotan hacia el explorador atravesando todo, con un vaivén suave. */
export function moveGhosts(g, dt) {
  const c = g.custom, e = c.explorer, gates = g.stats.gates || 0;
  const speed = Math.min(MAZE.ghostSpeedMax, MAZE.ghostSpeed + MAZE.ghostPerGate * gates + 0.03 * (g.level - 1));
  for (const h of c.ghosts) {
    h.t += dt;
    const dx = e.rx + 0.5 - h.x, dy = e.ry + 0.5 - h.y, d = Math.hypot(dx, dy) || 1;
    const wob = Math.sin(h.t * 2.4 + h.seed) * 0.6;
    h.vx = (dx / d) * speed - (dy / d) * wob * speed * 0.5;
    h.vy = (dy / d) * speed + (dx / d) * wob * speed * 0.5;
    h.x += h.vx * dt;
    h.y += h.vy * dt;
  }
}
