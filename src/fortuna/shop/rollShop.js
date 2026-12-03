import { PRICES } from '../config/balance.js';
import { BY_LINES, EXTRA_PLAYS } from '../config/plays.js';
import { MOD_IDS } from '../config/mods.js';
import { pickTalismans } from './pickTalismans.js';
import { talismanPrice } from './talismanPrice.js';
import { runRandom, runPick } from '../run/runRandom.js';
import { SOBRES, SOBRE_IDS, RUNA_PRICE } from '../config/sobres.js';
import { RUNAS } from '../runas/index.js';

/** Prismas: las jugadas de líneas salen el doble que las extra. */
const PRISM_POOL = [...BY_LINES, ...BY_LINES, ...Object.keys(EXTRA_PLAYS)];

/** Rellena el escaparate: 2 talismanes, 2 prismas distintos, 2 servicios, un sobre y una runa suelta. */
export function rollStock(run, unlocked) {
  const items = pickTalismans(run, 2, unlocked).map((t) => ({ k: 'talisman', id: t.id, price: talismanPrice(run, t) }));
  const prisms = [];
  while (prisms.length < 2) { const p = runPick(run, PRISM_POOL); if (!prisms.includes(p)) prisms.push(p); }
  prisms.forEach((play) => items.push({ k: 'prisma', play, price: PRICES.prisma }));
  items.push({ k: 'service', op: runRandom(run) < 0.5 ? 'quitar' : 'duplicar', price: PRICES.quitar });
  items.push({ k: 'service', op: 'mejorar', mod: runPick(run, MOD_IDS), price: PRICES.mejorar });
  const sobre = runPick(run, SOBRE_IDS);
  items.push({ k: 'sobre', kind: sobre, price: SOBRES[sobre].price });
  items.push({ k: 'runa', id: runPick(run, RUNAS).id, price: RUNA_PRICE });
  return items;
}

/** Abre la tienda de esta ronda (una vez: al volver a ella se ve igual). */
export function openStock(run, unlocked) {
  if (!run.shop) run.shop = { items: rollStock(run, unlocked), rerolls: 0 };
  return run.shop;
}

/** Precio de cambiar el escaparate de talismanes: 2, y 1 más cada vez en la misma tienda. */
export const rerollPrice = (run) => PRICES.reroll + (run.shop ? run.shop.rerolls : 0);

/** Cambia los talismanes del escaparate pagando. Devuelve false si no llega. */
export function reroll(run, unlocked) {
  const price = rerollPrice(run);
  if (run.coins < price) return false;
  run.coins -= price;
  run.shop.rerolls++;
  const fresh = pickTalismans(run, 2, unlocked).map((t) => ({ k: 'talisman', id: t.id, price: talismanPrice(run, t) }));
  run.shop.items = [...fresh, ...run.shop.items.filter((it) => it.k !== 'talisman')];
  return true;
}
