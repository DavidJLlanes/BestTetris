import { $ } from '../../../util/dom.js';
import { onOpen, backOverlay } from '../../../ui/overlays.js';
import { playSfx } from '../../../audio/index.js';
import { emit } from '../../../app/bus.js';
import { getRun, getMeta, saveFortuna, inSandbox } from '../../run/fortunaStore.js';
import { buyItem } from '../../shop/buyItem.js';
import { renderDeck } from './renderDeck.js';
import { renderShop } from '../shop/renderShop.js';
import { shopToast } from '../shop/shopToast.js';
import { ui } from '../../flow/state.js';

/** Panel de la bolsa: mirar las piezas o elegir la del servicio comprado en el taller. */
export function bindDeck() {
  onOpen('ov-fdeck', renderDeck);
  $('fd-cols').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-u]');
    const run = getRun();
    if (!b || !ui.service || !run) return;
    const r = buyItem(run, ui.service.index, +b.dataset.u);
    if (!r.ok) { playSfx('denied'); return; }
    playSfx(ui.service.op === 'quitar' ? 'jCrack' : 'jBuy');
    ui.service = null;
    saveFortuna();
    emit('fortuna', { kind: 'service', run, meta: getMeta(), practice: inSandbox() });
    backOverlay();
    renderShop();
    shopToast('Hecho: tu bolsa ha cambiado');
  });
  $('fd-done').addEventListener('click', () => { ui.service = null; });
}
