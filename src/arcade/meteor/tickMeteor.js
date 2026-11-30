import { payOwedRows } from '../shared/raiseWith.js';
import { spawnEvery } from './config.js';
import { spawnMeteor } from './spawnMeteor.js';
import { aimCannon } from './aimCannon.js';
import { fireCannon } from './fireCannon.js';
import { salvo } from './salvo.js';
import { moveMeteors } from './moveMeteors.js';

/** Un paso de Lluvia de meteoritos: apuntar, disparar, ráfagas por líneas, caída y meteoritos nuevos. */
export function tickMeteor(g, dt) {
  const c = g.custom;
  for (const b of c.beams) b.t += dt;
  c.beams = c.beams.filter((b) => b.t < b.life);
  aimCannon(g, dt);
  salvo(g);
  if (g.clearing) return; // mientras se van las filas, el cielo espera
  payOwedRows(g, () => {});
  if (g.over) return;
  fireCannon(g);
  moveMeteors(g, dt);
  if (g.over) return;
  if ((c.spawn -= dt) <= 0) { spawnMeteor(g); c.spawn = spawnEvery(g.level); }
}
