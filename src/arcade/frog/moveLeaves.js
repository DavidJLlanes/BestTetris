import { COLS } from '../../config/board.js';
import { sinkSpeed } from './config.js';
import { leafLanded } from './leafLanded.js';
import { petrifyLeaf } from './petrifyLeaf.js';

/** Las piezas flotantes bajan meciéndose de pared a pared; las que tocan la pila se petrifican. */
export function moveLeaves(g, dt) {
  const vy = sinkSpeed(g.level);
  for (const leaf of [...g.custom.leaves]) {
    leaf.age += dt;
    leaf.vy = vy;
    leaf.x += leaf.vx * dt;
    if (leaf.x < 0) { leaf.x = 0; leaf.vx = Math.abs(leaf.vx); }
    if (leaf.x > COLS - leaf.w) { leaf.x = COLS - leaf.w; leaf.vx = -Math.abs(leaf.vx); }
    leaf.y += vy * dt;
    if (leafLanded(g, leaf)) { petrifyLeaf(g, leaf); if (g.over) return; }
  }
}
