import { COLS, TOTAL } from '../../config/board.js';
import { INVASION } from './config.js';
import { invaderPos } from './invaderPos.js';
import { dropBlock } from '../shared/dropBlock.js';
import { stackTop } from '../shared/stackTop.js';

/** Un dron que llega a la pila (o al suelo) aterriza: se convierte en un bloque de roca. */
export function landDrones(g) {
  const f = g.custom.fleet, half = INVASION.size / 2;
  for (const d of f.drones) {
    if (!d.alive) continue;
    const p = invaderPos(f, d), x = Math.max(0, Math.min(COLS - 1, Math.floor(p.x)));
    if (p.y + half < Math.min(TOTAL, stackTop(g.board, x))) continue;
    d.alive = false;
    g.stats.landed = (g.stats.landed || 0) + 1;
    const y = dropBlock(g, x, 'G');
    g.emit('droneLand', { x, y: y < 0 ? p.y : y });
    if (g.over) return;
  }
}
