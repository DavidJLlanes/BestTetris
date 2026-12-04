import { VENUES, venuePrice } from '../config/venues.js';
import { getMosaico, saveMosaico } from '../store/mosaicoStore.js';
import { spendCoins } from '../store/spendCoins.js';
import { giveBoost } from '../store/giveBoost.js';
import { venueLit } from './venueLit.js';
import { barrioOpen } from './barrioOpen.js';

/** Enciende el local k del barrio b pagando su precio y regala su potenciador. Devuelve si se pudo. */
export function lightVenue(b, k) {
  if (!barrioOpen(b) || venueLit(b, k) || !spendCoins(venuePrice(b, k))) return false;
  const d = getMosaico();
  d.venues = d.venues || {};
  d.venues[b] = { ...(d.venues[b] || {}), [k]: 1 };
  saveMosaico();
  giveBoost(VENUES[k].gift, 1);
  return true;
}
