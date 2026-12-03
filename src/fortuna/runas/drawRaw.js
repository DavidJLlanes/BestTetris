import { runRandom } from '../run/runRandom.js';

/** Saca una carta de la bolsa de la ronda (la vuelve a barajar si se vació), sin tocar la cola. */
export function drawRaw(g) {
  const c = g.custom;
  if (!c.pile.length) c.pile = c.run.deck.slice().sort(() => g.random() - 0.5);
  c.drawn++;
  return c.pile.pop() || c.run.deck[Math.floor(runRandom(c.run) * c.run.deck.length)];
}
