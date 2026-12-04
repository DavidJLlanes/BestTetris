import { $ } from '../../../util/dom.js';
import { onOpen, pushOverlay } from '../../../ui/overlays.js';
import { goMenu } from '../../../app/goMenu.js';
import { playSfx } from '../../../audio/index.js';
import { emit } from '../../../app/bus.js';
import { getRun, getMeta, saveFortuna, inSandbox } from '../../run/fortunaStore.js';
import { buyItem } from '../../shop/buyItem.js';
import { reroll } from '../../shop/rollShop.js';
import { sellTalisman } from '../../shop/sellTalisman.js';
import { nextRound } from '../../run/nextRound.js';
import { unlockedTalismans } from '../../unlock/unlockedTalismans.js';
import { openSala } from '../../flow/openSala.js';
import { shopToast } from './shopToast.js';
import { renderShop } from './renderShop.js';
import { ui } from '../../flow/state.js';
import { endTutorial } from '../../tutorial/endTutorial.js';
import { openPack } from '../../flow/openPack.js';
import { openEvent } from '../../flow/openEvent.js';
import { leaveClosedShop } from '../../flow/leaveClosedShop.js';
import { useRunaShop } from '../../flow/useRunaShop.js';
import { fuseTalismans } from '../../shop/fuseTalismans.js';
import { talismanById } from '../../talismans/index.js';

const REASONS = { coins: 'No te llegan las monedas', slots: 'No te caben más talismanes: vende uno', runas: 'No te caben más runas: usa una', sold: 'Ya está comprado' };
const RUNA_WHY = { round: 'Esta runa se usa jugando la ronda', useless: 'Ahora no tendría efecto' };

/** Usa una runa entre rondas (sala o tienda). Devuelve true si se usó. */
export function useRunaHere(run, slot, toast) {
  const r = useRunaShop(run, slot);
  if (!r.ok) { playSfx('denied'); toast(RUNA_WHY[r.reason] || 'No se puede'); return false; }
  playSfx('jUnlock');
  saveFortuna();
  emit('fortuna', { kind: 'runa', run, meta: getMeta(), practice: inSandbox() });
  return true;
}

/** Después de cada cambio: guardar, avisar a los logros y repintar. */
function changed(run, kind) {
  saveFortuna();
  emit('fortuna', { kind, run, meta: getMeta(), practice: inSandbox() });
  renderShop();
}

/** Compras, cambio de escaparate, venta y salida a la siguiente ronda. */
export function bindShop() {
  onOpen('ov-fshop', () => {
    ui.sellSlot = null;
    const run = getRun();
    if (!run || run.phase !== 'shop' || !run.shop) { queueMicrotask(leaveClosedShop); return; } // una tienda ya cerrada no se enseña
    renderShop();
  });
  onOpen('ov-fdeck', () => {}); // el panel de la bolsa se pinta solo (deck/bindDeck)
  $('ov-fshop').addEventListener('click', (e) => {
    const run = getRun();
    if (!run || !run.shop) return;
    const b = e.target.closest('[data-buy]');
    if (b) {
      const it = run.shop.items[+b.dataset.buy];
      if (it.k === 'service') {
        if (run.coins < it.price) { playSfx('denied'); shopToast(REASONS.coins); return; }
        ui.service = { index: +b.dataset.buy, op: it.op, mod: it.mod, seal: it.seal };
        pushOverlay('ov-fdeck');
        return;
      }
      const r = buyItem(run, +b.dataset.buy);
      if (!r.ok) { playSfx('denied'); shopToast(REASONS[r.reason] || 'No se puede'); return; }
      playSfx('jBuy');
      changed(run, 'buy');
      if (it.k === 'sobre') openPack(it.kind, 'shop', { fresh: true });
      return;
    }
    const fu = e.target.closest('[data-fuse]');
    if (fu && run) {
      const r = fuseTalismans(run, fu.dataset.fuse);
      if (!r.ok) { playSfx('denied'); shopToast(REASONS[r.reason] || 'No se puede'); return; }
      playSfx('fFuse');
      shopToast(`¡Fusión! Ahora llevas ${talismanById(r.id).name}`);
      ui.sellSlot = null;
      if (!inSandbox()) { const m = getMeta(); m.fused = [...new Set([...(m.fused || []), r.id])]; } // fusiones descubiertas
      changed(run, 'fuse');
      return;
    }
    const ru = e.target.closest('[data-use-runa]');
    if (ru && run) { if (useRunaHere(run, +ru.dataset.useRuna, shopToast)) renderShop(); return; }
    const slot = e.target.closest('#fh-mine [data-slot]');
    if (slot) { const i = +slot.dataset.slot; ui.sellSlot = ui.sellSlot === i ? null : i; playSfx('ui'); renderShop(); }
  });
  $('fh-reroll').addEventListener('click', () => {
    const run = getRun();
    if (!run || !reroll(run, unlockedTalismans())) { playSfx('denied'); return; }
    playSfx('jWhoosh');
    changed(run, 'reroll');
  });
  $('fh-sell').addEventListener('click', () => {
    const run = getRun();
    if (!run || ui.sellSlot == null) return;
    const got = sellTalisman(run, ui.sellSlot);
    if (!got) { playSfx('denied'); shopToast('Los talismanes eternos no se venden'); return; }
    ui.sellSlot = null;
    playSfx('jReward', { i: 2 });
    shopToast(`Vendido por ${got} ${got === 1 ? 'moneda' : 'monedas'}`);
    changed(run, 'sell');
  });
  $('fh-next').addEventListener('click', () => {
    const run = getRun();
    if (!run) return;
    if (inSandbox()) { endTutorial(); return; } // el tutorial acaba en su tienda
    if (run.phase !== 'shop') return; // la tienda ya se cerró: no se salta una ronda
    if (run.event) { openEvent(); return; } // la encrucijada se decide antes de seguir
    nextRound(run);
    saveFortuna();
    playSfx('ui');
    openSala({ fromShop: true });
  });
  $('fh-back').addEventListener('click', goMenu);
  $('fh-deck').addEventListener('click', () => { ui.service = null; pushOverlay('ov-fdeck'); });
  $('fh-plays').addEventListener('click', () => pushOverlay('ov-fplays'));
}
