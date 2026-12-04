import { $ } from '../../../util/dom.js';
import { playSfx } from '../../../audio/index.js';
import { pushOverlay } from '../../../ui/overlays.js';
import { nopeCard } from '../../../ui/modeCards/nopeCard.js';
import { buyBoost } from '../../store/buyBoost.js';
import { renderShop } from './renderShop.js';
import { renderHub } from '../renderHub.js';

/** Abrir la tienda desde el inicio de Mosaico y comprar potenciadores con monedas. */
export function bindShop() {
  $('mz-shop').addEventListener('click', () => { playSfx('ui'); renderShop(); pushOverlay('ov-mshop'); });
  $('msh-list').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-buy]');
    if (!btn) return;
    if (!buyBoost(btn.dataset.buy)) { nopeCard(btn); return; }
    playSfx('mCoin');
    const id = btn.dataset.buy;
    renderShop(); renderHub();
    const again = $('msh-list').querySelector(`[data-buy="${id}"]`);
    if (again) { again.focus(); again.closest('.msh-item').classList.add('bought'); }
  });
}
