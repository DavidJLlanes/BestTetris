import { TALISMANS } from '../talismans/index.js';
import { RARITY_ODDS } from '../config/balance.js';
import { runRandom } from '../run/runRandom.js';
import { noTalismans } from '../run/noTalismans.js';

/** n talismanes al azar para la tienda: abiertos, que no tengas y sin repetir. */
export function pickTalismans(run, n, unlocked) {
  if (noTalismans(run)) return []; // El monje no lleva talismanes: la tienda no los enseña
  const owned = new Set(run.talismans.map((t) => t.id));
  const picked = [];
  for (let i = 0; i < n; i++) {
    const r = runRandom(run);
    let acc = 0, rarity = 1;
    for (const [k, p] of RARITY_ODDS) { acc += p; if (r < acc) { rarity = k; break; } }
    const free = (k) => TALISMANS.filter((t) => t.rarity === k && unlocked.has(t.id) && !owned.has(t.id) && !picked.includes(t));
    const pool = free(rarity).length ? free(rarity) : free(1).length ? free(1) : free(2);
    if (!pool.length) break;
    picked.push(pool[Math.floor(runRandom(run) * pool.length)]);
  }
  return picked;
}
