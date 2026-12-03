import { MIN_DECK } from '../config/balance.js';

/**
 * Servicios de la tienda sobre una carta de tu bolsa: quitarla, duplicarla (con su mejora) o
 * mejorarla, o ponerle un sello. Devuelve false si no se puede (bolsa mínima, carta que no existe o ya mejorada igual).
 */
export function applyService(run, it, cardU) {
  const i = run.deck.findIndex((c) => c.u === cardU);
  if (i < 0) return false;
  const card = run.deck[i];
  if (it.op === 'quitar') {
    if (run.deck.length <= MIN_DECK) return false;
    run.deck.splice(i, 1);
  } else if (it.op === 'duplicar') {
    run.deck.splice(i + 1, 0, { u: run.nextUid++, t: card.t, mod: card.mod, seal: card.seal });
  } else if (it.op === 'mejorar') {
    if (card.mod === it.mod) return false;
    card.mod = it.mod;
  } else if (it.op === 'sellar') {
    if (card.seal === it.seal) return false;
    card.seal = it.seal;
  } else return false;
  return true;
}
