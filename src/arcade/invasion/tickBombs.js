import { COLS, TOTAL } from '../../config/board.js';
import { INVASION } from './config.js';
import { pieceCellSet } from '../shared/pieceCellSet.js';
import { dropBlock } from '../shared/dropBlock.js';

/**
 * Las bombas caen. Si dan en la pieza, la pieza hace de escudo (puntos); si dan en la pila
 * o en el suelo, dejan un bloque de roca encima.
 */
export function tickBombs(g, dt) {
  const c = g.custom, set = pieceCellSet(g);
  for (const b of c.bombs) {
    b.y += INVASION.bombSpeed * dt;
    b.t += dt;
    const x = Math.max(0, Math.min(COLS - 1, Math.floor(b.x))), y = Math.floor(b.y + 0.2);
    if (set.has(`${x},${y}`)) {
      b.dead = true;
      g.score += 20 * g.level;
      g.stats.shields = (g.stats.shields || 0) + 1;
      g.emit('bombBlocked', { x: b.x, y: b.y });
      continue;
    }
    if (y >= TOTAL || (y >= 0 && g.board[y][x])) {
      b.dead = true;
      const at = dropBlock(g, x, 'G');
      g.emit('bombHit', { x, y: at });
      if (g.over) return;
    }
  }
  c.bombs = c.bombs.filter((b) => !b.dead);
}
