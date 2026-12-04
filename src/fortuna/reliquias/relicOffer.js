import { RELIQUIAS } from './index.js';
import { runPick } from '../run/runRandom.js';
import { noTalismans } from '../run/noTalismans.js';

/**
 * Reliquia que ofrece la tienda en esta sala: se elige una vez por sala entre las que no tienes.
 * Devuelve su id, o null si ya la compraste o no quedan.
 */
export function relicOffer(run) {
  const owned = run.relics || [];
  if (!run.relicOffer || run.relicOffer.sala !== run.sala) {
    const pool = RELIQUIAS.filter((r) => !owned.includes(r.id) && !(r.id === 'bolsillo' && noTalismans(run)));
    run.relicOffer = { sala: run.sala, id: pool.length ? runPick(run, pool).id : null, bought: false };
  }
  return run.relicOffer.bought ? null : run.relicOffer.id;
}
