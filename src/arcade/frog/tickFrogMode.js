import { leafEvery } from './config.js';
import { spawnLeaf } from './spawnLeaf.js';
import { moveLeaves } from './moveLeaves.js';
import { popByLines } from './popByLines.js';
import { tickFrog } from './tickFrog.js';

/** Un paso de Ranita: piezas flotantes que bajan, las líneas que las deshacen y la rana saltando. */
export function tickFrogMode(g, dt) {
  const c = g.custom;
  popByLines(g);
  if (g.clearing) return;
  moveLeaves(g, dt);
  if (g.over) return;
  if ((c.spawn -= dt) <= 0) { spawnLeaf(g); c.spawn = leafEvery(g.level); }
  tickFrog(g, dt);
}
