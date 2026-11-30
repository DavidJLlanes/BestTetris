import { HIDDEN } from '../../config/board.js';
import { settleFrog } from './settleFrog.js';
import { chooseHop } from './chooseHop.js';
import { startHop } from './startHop.js';
import { finishHop } from './finishHop.js';

/** La rana: termina su salto, sigue a lo que pisa y, tras un respiro, elige el salto que más la sube. */
export function tickFrog(g, dt) {
  const f = g.custom.frog;
  f.land = Math.max(0, f.land - dt);
  f.born += dt;
  if (f.hop) {
    f.hop.t += dt;
    if (f.hop.t >= f.hop.dur) finishHop(g);
    return;
  }
  if (settleFrog(g)) return;
  if (f.y < HIDDEN - 2) f.on = { kind: 'ground' }; // nunca se va por encima del tablero
  if ((f.wait -= dt) > 0) return;
  const hop = chooseHop(g, f);
  if (hop) startHop(g, hop);
  else f.wait = 0.12;
}
