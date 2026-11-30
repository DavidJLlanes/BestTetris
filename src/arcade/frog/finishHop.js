import { FROG } from './config.js';
import { hopGoal } from './hopGoal.js';
import { standOn } from './standOn.js';
import { crossBank } from './crossBank.js';

/** La rana cae del salto: se queda en lo que haya pisado (o en la orilla, y cruza). */
export function finishHop(g) {
  const f = g.custom.frog, t = f.hop.target, goal = hopGoal(g, t);
  f.hop = null;
  f.x = goal.x; f.y = goal.y;
  if (t.kind === 'bank') { crossBank(g); return; }
  f.on = t.kind === 'leaf' || t.kind === 'piece' ? { kind: t.kind, id: t.id, dx: t.dx } : { kind: 'ground' };
  if (!standOn(g, f)) f.on = { kind: 'ground' };
  f.land = 0.18;
  f.wait = FROG.rest;
  g.emit('frogLand', { x: f.x, y: f.y, kind: t.kind });
}
