import { talismanById } from '../talismans/index.js';
import { RUNA_SLOTS } from '../runas/index.js';
import { hasRelic } from '../reliquias/hasRelic.js';
import { usedSlots } from '../ediciones/usedSlots.js';
import { noTalismans } from '../run/noTalismans.js';

/**
 * Te quedas una carta (de un sobre, de un vale o comprada suelta): runa, talismán o prisma.
 * Devuelve { ok, reason } (reason: 'slots' si no cabe).
 */
export function takeCard(run, card) {
  if (card.k === 'runa') {
    run.runas = run.runas || [];
    if (run.runas.length >= (run.runaSlots || RUNA_SLOTS)) return { ok: false, reason: 'runas' };
    run.runas.push(card.id);
  } else if (card.k === 'talisman') {
    if (noTalismans(run) || (card.ed !== 'negativa' && usedSlots(run) >= run.slots)) return { ok: false, reason: 'slots' };
    const t = { id: card.id, v: 0, ...(card.ed ? { ed: card.ed } : {}), ...(card.stk ? { stk: card.stk } : {}) }, d = talismanById(card.id);
    if (d.onRoundStart) d.onRoundStart(t, run);
    run.talismans.push(t);
  } else if (card.k === 'prisma') run.levels[card.id] = (run.levels[card.id] || 1) + (hasRelic(run, 'lente') ? 2 : 1);
  return { ok: true };
}
