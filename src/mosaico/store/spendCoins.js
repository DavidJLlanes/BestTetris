import { getMosaico, saveMosaico } from './mosaicoStore.js';
import { coins } from './coins.js';

/** Gasta monedas si llegan. Devuelve si se pudo. */
export function spendCoins(n) {
  if (coins() < n) return false;
  const d = getMosaico();
  d.spent = (d.spent || 0) + n;
  saveMosaico();
  return true;
}
