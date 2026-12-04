import { sellValue } from './sellValue.js';

/** Vende el talismán del hueco `slot`: te devuelve la mitad de su precio (ver sellValue). */
export function sellTalisman(run, slot) {
  const t = run.talismans[slot];
  if (!t || t.stk === 'eterno') return 0; // los eternos no se venden
  const price = sellValue(run, t);
  run.talismans.splice(slot, 1);
  run.coins += price;
  return price;
}
