import { runRandom } from '../run/runRandom.js';

/** n piezas al azar de la bolsa (sin repetir) que aún no tienen esta mejora pasan a tenerla. */
export function improveRandom(run, mod, n) {
  const free = run.deck.filter((c) => c.mod !== mod);
  let done = 0;
  while (done < n && free.length) {
    const [card] = free.splice(Math.floor(runRandom(run) * free.length), 1);
    card.mod = mod; done++;
  }
  return done;
}
