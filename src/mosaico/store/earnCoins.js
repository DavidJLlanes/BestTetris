import { getMosaico, saveMosaico } from './mosaicoStore.js';

/** Suma monedas ganadas y guarda. */
export function earnCoins(n) {
  if (!(n > 0)) return;
  const d = getMosaico();
  d.earned = (d.earned || 0) + Math.round(n);
  saveMosaico();
}
