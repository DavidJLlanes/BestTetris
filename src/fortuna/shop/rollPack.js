import { RUNAS } from '../runas/index.js';
import { ALL_PLAYS } from '../config/plays.js';
import { pickTalismans } from './pickTalismans.js';
import { runRandom } from '../run/runRandom.js';

/** n distintos de una lista, al azar de la partida. */
function some(run, list, n) {
  const pool = list.slice(), out = [];
  while (out.length < n && pool.length) out.push(pool.splice(Math.floor(runRandom(run) * pool.length), 1)[0]);
  return out;
}

/** Las 3 cartas de un sobre: { k: 'runa' | 'talisman' | 'prisma', id }. */
export function rollPack(run, kind, unlocked) {
  if (kind === 'runas') return some(run, RUNAS.map((r) => r.id), 3).map((id) => ({ k: 'runa', id }));
  if (kind === 'talismanes') return pickTalismans(run, 3, unlocked).map((t) => ({ k: 'talisman', id: t.id }));
  return some(run, ALL_PLAYS, 3).map((id) => ({ k: 'prisma', id }));
}
