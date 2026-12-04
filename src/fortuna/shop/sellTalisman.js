import { talismanById } from '../talismans/index.js';
import { sellPrice } from './talismanPrice.js';

/** Vende el talismán del hueco `slot`: te devuelve la mitad de su precio. */
export function sellTalisman(run, slot) {
  const t = run.talismans[slot];
  if (!t || t.stk === 'eterno') return 0; // los eternos no se venden
  const price = sellPrice(run, talismanById(t.id), t.ed);
  run.talismans.splice(slot, 1);
  run.coins += price;
  return price;
}
