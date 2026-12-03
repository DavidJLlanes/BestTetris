import { $ } from '../../../util/dom.js';
import { onOpen, backOverlay } from '../../../ui/overlays.js';
import { playSfx } from '../../../audio/index.js';
import { emit } from '../../../app/bus.js';
import { getRun, getMeta, saveFortuna, inSandbox } from '../../run/fortunaStore.js';
import { takeCard } from '../../shop/takeCard.js';
import { renderPack } from './renderPack.js';
import { ui } from '../../flow/state.js';

const FULL = { slots: 'No te caben más talismanes: vende uno antes', runas: 'No te caben más runas: usa una antes' };

/** Cierra el sobre: ya no se puede volver a él. */
function close(run) {
  if (run) run.pack = null;
  ui.pack = null;
  saveFortuna();
  backOverlay();
}

/** Elegir una carta del sobre o ninguna. */
export function bindPack() {
  onOpen('ov-fpack', renderPack);
  $('fp-cards').addEventListener('click', (e) => {
    const b = e.target.closest('[data-pick]'), run = getRun();
    if (!b || !run || !ui.pack) return;
    const r = takeCard(run, ui.pack.cards[+b.dataset.pick]);
    if (!r.ok) { playSfx('denied'); $('fp-note').textContent = FULL[r.reason] || 'No se puede'; return; }
    playSfx('jBuy');
    emit('fortuna', { kind: 'pack', run, meta: getMeta(), practice: inSandbox() });
    close(run);
  });
  $('fp-skip').addEventListener('click', () => { playSfx('ui'); close(getRun()); });
}
