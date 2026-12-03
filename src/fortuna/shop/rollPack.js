import { RUNAS, ARCANAS } from '../runas/index.js';
import { ALL_PLAYS } from '../config/plays.js';
import { pickTalismans } from './pickTalismans.js';
import { runRandom } from '../run/runRandom.js';
import { hasRelic } from '../reliquias/hasRelic.js';
import { rollEdition } from '../ediciones/rollEdition.js';

/** n distintos de una lista, al azar de la partida. */
function some(run, list, n) {
  const pool = list.slice(), out = [];
  while (out.length < n && pool.length) out.push(pool.splice(Math.floor(runRandom(run) * pool.length), 1)[0]);
  return out;
}

/** Las 3 cartas de un sobre (4 con el Sobre grande; el arcano trae una menos): { k: 'runa' | 'talisman' | 'prisma', id }. */
export function rollPack(run, kind, unlocked) {
  const n = hasRelic(run, 'sobrecito') ? 4 : 3;
  if (kind === 'arcano') return some(run, ARCANAS.map((r) => r.id), n - 1).map((id) => ({ k: 'runa', id }));
  if (kind === 'runas') return some(run, RUNAS.map((r) => r.id), n).map((id) => ({ k: 'runa', id }));
  if (kind === 'talismanes') return pickTalismans(run, n, unlocked).map((t) => ({ k: 'talisman', id: t.id, ed: rollEdition(run) }));
  return some(run, ALL_PLAYS, n).map((id) => ({ k: 'prisma', id }));
}
