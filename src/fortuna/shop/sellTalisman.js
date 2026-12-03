import { talismanById } from '../talismans/index.js';
import { sellPrice } from './talismanPrice.js';

/** Vende el talismán del hueco `slot`: te devuelve la mitad de su precio. */
export function sellTalisman(run, slot) {
  const t = run.talismans[slot];
  if (!t) return 0;
  const price = sellPrice(run, talismanById(t.id), t.ed);
  run.talismans.splice(slot, 1);
  run.coins += price;
  return price;
}
