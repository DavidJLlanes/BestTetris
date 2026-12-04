import { RARITY_PRICE } from '../config/balance.js';
import { riskRules } from '../config/risks.js';
import { hasRelic } from '../reliquias/hasRelic.js';
import { EDICIONES } from '../config/ediciones.js';

/** Precio de un talismán: según su rareza (fijo por talismán) y el riesgo de la partida. */
export function talismanPrice(run, t) {
  const [lo, hi] = RARITY_PRICE[t.rarity];
  const spread = [...t.id].reduce((a, ch) => a + ch.charCodeAt(0), 0) % (hi - lo + 1);
  return Math.max(1, lo + spread + riskRules(run.risk).priceDelta - (hasRelic(run, 'cliente') ? 1 : 0) - ((run.masteryLv || {})[t.id] || 0)); // 1 menos por estrella de maestría
}

/** Lo que te dan al vender un talismán: la mitad de su precio con su edición (al menos 1). */
export const sellPrice = (run, t, ed = null) => Math.max(1, Math.floor((talismanPrice(run, t) + (ed ? EDICIONES[ed].price : 0)) / 2));
