import { PRICES } from '../config/balance.js';
import { BY_LINES, EXTRA_PLAYS } from '../config/plays.js';
import { MOD_IDS } from '../config/mods.js';
import { pickTalismans } from './pickTalismans.js';
import { talismanPrice } from './talismanPrice.js';
import { runRandom, runPick } from '../run/runRandom.js';
import { SOBRES, SOBRE_POOL, RUNA_PRICE } from '../config/sobres.js';
import { RUNAS } from '../runas/index.js';
import { countOf } from '../talismans/passive.js';
import { hasRelic } from '../reliquias/hasRelic.js';
import { relicOffer } from '../reliquias/relicOffer.js';
import { RELIC_PRICE } from '../reliquias/index.js';
import { SELLO_IDS, SEAL_PRICE } from '../config/sellos.js';
import { rollEdition } from '../ediciones/rollEdition.js';
import { rollSticker } from '../pegatinas/rollSticker.js';
import { noTalismans } from '../run/noTalismans.js';
import { EDICIONES } from '../config/ediciones.js';

/** Artículo de talismán con su edición y su pegatina (si salen) y su precio (el de alquiler cuesta 1). */
const talItem = (run, t) => {
  const e = rollEdition(run), stk = rollSticker(run);
  const price = stk === 'alquiler' ? 1 : talismanPrice(run, t) + (e ? EDICIONES[e].price : 0);
  return { k: 'talisman', id: t.id, ed: e, stk, price };
};

/** Prismas: las jugadas de líneas salen el doble que las extra. */
const PRISM_POOL = [...BY_LINES, ...BY_LINES, ...Object.keys(EXTRA_PLAYS)];

/** Talismanes que enseña el escaparate (3 con la reliquia Escaparate). */
const talCount = (run) => (hasRelic(run, 'escaparate') ? 3 : 2);

/**
 * Rellena el escaparate: 2 talismanes, 2 prismas distintos, 2 servicios del taller, un sobre, una
 * runa suelta y la reliquia de la sala (si queda).
 */
export function rollStock(run, unlocked) {
  const items = pickTalismans(run, talCount(run), unlocked).map((t) => talItem(run, t));
  const prisms = [];
  while (prisms.length < 2) { const p = runPick(run, PRISM_POOL); if (!prisms.includes(p)) prisms.push(p); }
  prisms.forEach((play) => items.push({ k: 'prisma', play, price: PRICES.prisma }));
  items.push({ k: 'service', op: runRandom(run) < 0.5 ? 'quitar' : 'duplicar', price: PRICES.quitar });
  if (runRandom(run) < 0.35) items.push({ k: 'service', op: 'sellar', seal: runPick(run, SELLO_IDS), price: SEAL_PRICE });
  else items.push({ k: 'service', op: 'mejorar', mod: runPick(run, MOD_IDS), price: PRICES.mejorar });
  const sobre = runPick(run, noTalismans(run) ? SOBRE_POOL.filter((k) => k !== 'talismanes') : SOBRE_POOL);
  items.push({ k: 'sobre', kind: sobre, price: SOBRES[sobre].price });
  items.push({ k: 'runa', id: runPick(run, RUNAS).id, price: RUNA_PRICE });
  const relic = relicOffer(run);
  if (relic) items.push({ k: 'reliquia', id: relic, price: RELIC_PRICE });
  return items;
}

/** Abre la tienda de esta ronda (una vez: al volver a ella se ve igual). */
export function openStock(run, unlocked) {
  if (!run.shop) run.shop = { items: rollStock(run, unlocked), rerolls: 0 };
  return run.shop;
}

/** Precio de cambiar el escaparate de talismanes: 2, y 1 más cada vez en la misma tienda. */
export const rerollPrice = (run) => Math.max(0, PRICES.reroll + (run.shop ? run.shop.rerolls : 0) - countOf(run, 'regateo') - (hasRelic(run, 'rebaja') ? 1 : 0));

/** Cambia los talismanes del escaparate pagando. Devuelve false si no llega. */
export function reroll(run, unlocked) {
  const price = rerollPrice(run);
  if (run.coins < price) return false;
  run.coins -= price;
  run.shop.rerolls++;
  const fresh = pickTalismans(run, talCount(run), unlocked).map((t) => talItem(run, t));
  run.shop.items = [...fresh, ...run.shop.items.filter((it) => it.k !== 'talisman')];
  return true;
}
