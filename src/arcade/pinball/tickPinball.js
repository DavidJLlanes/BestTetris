import { pieceCellSet } from '../shared/pieceCellSet.js';
import { payOwedRows } from '../shared/raiseWith.js';
import { PINBALL } from './config.js';
import { placeFlippers } from './placeFlippers.js';
import { tickFlippers } from './tickFlippers.js';
import { tickMultiplier } from './tickMultiplier.js';
import { stepPinball } from './stepPinball.js';
import { unstickBall } from './unstickBall.js';
import { bumpBlock } from './bumpBlock.js';
import { drainBall } from './drainBall.js';
import { launchPinball } from './launchPinball.js';

/** Un paso de Pinball: flippers, multiplicador y la bola rebotando por la mesa que construyes. */
export function tickPinball(g, dt) {
  const c = g.custom;
  c.clock += dt;
  for (const k in c.lit) if (c.clock - c.lit[k] > 1) delete c.lit[k]; // los apagados ya no hacen falta
  placeFlippers(g, Math.min(1, dt * 8));
  tickMultiplier(g, dt);
  tickFlippers(g, dt);
  payOwedRows(g, () => {});
  if (g.over) return;
  const b = c.ball;
  if (!b) {
    if ((c.relaunch -= dt) <= 0 && !g.clearing) launchPinball(g);
    return;
  }
  const set = pieceCellSet(g);
  unstickBall(g, b, set);
  b.age += dt;
  const out = stepPinball(g, b, dt, set, (hit) => bumpBlock(g, hit.x, hit.y, hit.piece ? g.cur.type : g.board[hit.y][hit.x]));
  b.trail.unshift([b.x, b.y]);
  if (b.trail.length > PINBALL.trail) b.trail.pop();
  if (out === 'lost') drainBall(g);
}
