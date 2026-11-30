import { finish } from '../../core/game/finish.js';
import { pieceCellSet } from '../shared/pieceCellSet.js';
import { MAZE } from './config.js';
import { burstGhosts } from './burstGhosts.js';

/** La pieza en juego disuelve los fantasmas que toca; si uno alcanza al explorador, pierde una vida. */
export function hitGhosts(g) {
  const c = g.custom, e = c.explorer, set = pieceCellSet(g);
  burstGhosts(g, 'piece', (h) => set.has(`${Math.floor(h.x)},${Math.floor(h.y)}`));
  if (e.hurt > 0) return;
  const hit = c.ghosts.find((h) => Math.hypot(h.x - e.rx - 0.5, h.y - e.ry - 0.5) < 0.62);
  if (!hit) return;
  c.ghosts = c.ghosts.filter((h) => h !== hit);
  c.lives -= 1;
  e.hurt = MAZE.hitInvuln;
  g.emit('explorerHit', { x: e.rx + 0.5, y: e.ry + 0.5, lives: c.lives });
  if (c.lives <= 0) finish(g, false);
}
