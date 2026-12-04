import { BOOSTERS, BOOSTER_GIFT } from '../config/boosters.js';
import { getMosaico, saveMosaico } from '../store/mosaicoStore.js';
import { giveBoost } from '../store/giveBoost.js';
import { boostOpen } from './boostOpen.js';

/** Regala las primeras unidades de cada potenciador recién abierto. Devuelve los nuevos. */
export function grantBoosts() {
  const d = getMosaico();
  d.gifted = d.gifted || {};
  const fresh = BOOSTERS.filter((b) => boostOpen(b) && !d.gifted[b.id]);
  fresh.forEach((b) => { d.gifted[b.id] = 1; giveBoost(b.id, BOOSTER_GIFT); });
  if (fresh.length) saveMosaico();
  return fresh;
}
