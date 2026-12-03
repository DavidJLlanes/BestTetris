import { talismanById } from '../talismans/index.js';
import { applyService } from './applyService.js';

/**
 * Compra un artículo del escaparate. Los servicios necesitan una carta de tu bolsa (cardU).
 * Devuelve { ok, reason } (reason: 'coins', 'slots', 'card', 'sold').
 */
export function buyItem(run, index, cardU = null) {
  const it = run.shop && run.shop.items[index];
  if (!it || it.sold) return { ok: false, reason: 'sold' };
  if (run.coins < it.price) return { ok: false, reason: 'coins' };
  if (it.k === 'talisman') {
    if (run.talismans.length >= run.slots) return { ok: false, reason: 'slots' };
    const def = talismanById(it.id);
    const t = { id: it.id, v: 0 };
    if (def.onRoundStart) def.onRoundStart(t);
    run.talismans.push(t);
  } else if (it.k === 'prisma') {
    run.levels[it.play] = (run.levels[it.play] || 1) + 1;
  } else if (!applyService(run, it, cardU)) return { ok: false, reason: 'card' };
  run.coins -= it.price;
  it.sold = true;
  return { ok: true };
}
