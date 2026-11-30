import { HIDDEN } from '../../config/board.js';

/** Un fantasma de energía entra por arriba, por el lado contrario al explorador. */
export function spawnGhost(g) {
  const c = g.custom, e = c.explorer;
  const x = e.x < 5 ? 6 + g.random() * 3.5 : 0.5 + g.random() * 3.5;
  c.ghosts.push({ x, y: HIDDEN - 0.6, t: 0, seed: g.random() * 6 });
  g.emit('ghostSpawn', { x });
}
