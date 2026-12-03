import { applyService } from './applyService.js';
import { takeCard } from './takeCard.js';
import { buyRelic } from '../reliquias/buyRelic.js';
import { hasRelic } from '../reliquias/hasRelic.js';

/**
 * Compra un artículo del escaparate. Los servicios necesitan una carta de tu bolsa (cardU). Un
 * sobre se paga aquí y sus cartas se eligen después (ui de sobres). Devuelve { ok, reason }
 * (reason: 'coins', 'slots', 'runas', 'card', 'sold').
 */
export function buyItem(run, index, cardU = null) {
  const it = run.shop && run.shop.items[index];
  if (!it || it.sold) return { ok: false, reason: 'sold' };
  if (run.coins < it.price) return { ok: false, reason: 'coins' };
  if (it.k === 'talisman' || it.k === 'runa') {
    const r = takeCard(run, it);
    if (!r.ok) return r;
  } else if (it.k === 'prisma') {
    run.levels[it.play] = (run.levels[it.play] || 1) + (hasRelic(run, 'lente') ? 2 : 1);
  } else if (it.k === 'reliquia') {
    if (!buyRelic(run, it.id)) return { ok: false, reason: 'sold' };
  } else if (it.k === 'sobre') {
    run.stats.packs = (run.stats.packs || 0) + 1;
  } else if (!applyService(run, it, cardU)) return { ok: false, reason: 'card' };
  run.coins -= it.price;
  it.sold = true;
  if (it.k === 'reliquia') run.stats.relics = (run.stats.relics || 0) + 1;
  return { ok: true };
}
