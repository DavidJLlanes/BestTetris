import { $ } from '../../../util/dom.js';
import { nopeCard } from '../../../ui/modeCards/nopeCard.js';
import { useBoost } from '../../flow/useBoost.js';
import { spinSlot } from '../../flow/spinSlot.js';
import { giveUp } from '../../flow/giveUp.js';
import { mz } from '../../flow/state.js';

/** Toques en la barra de potenciadores y en el botón de terminar cuando no queda sitio. */
export function bindBar() {
  $('mz-boost').addEventListener('click', (e) => {
    const el = e.target.closest('[data-boost]');
    if (!el || !mz.game) return;
    mz.bar.on = false;
    if (el.classList.contains('locked')) { nopeCard(el); return; }
    if (el.dataset.boost === 'rotate') spinSlot(); else useBoost(el.dataset.boost);
  });
  $('mz-giveup').addEventListener('click', giveUp);
}
