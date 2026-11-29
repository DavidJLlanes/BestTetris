import { UNLOCK_RULES } from '../../arcade/unlock/unlockRules.js';
import { unlockState } from '../../arcade/unlock/unlockState.js';
import { getMode } from '../../modes/registry.js';
import { formatNumber } from '../../util/formatNumber.js';

/**
 * Tarjetas de modos que se abren jugando: candado, qué hace falta para abrirlo y cuánto falta
 * (barra de progreso en la insignia). Al abrirse vuelven a ser tarjetas normales.
 */
export function refreshLocks(list) {
  for (const id of Object.keys(UNLOCK_RULES)) {
    const card = list.querySelector(`.mode[data-mode="${id}"]`);
    if (!card) continue;
    const st = unlockState(id), desc = card.querySelector('.mode-desc');
    card.classList.toggle('locked', !st.open);
    card.setAttribute('aria-disabled', String(!st.open));
    if (st.open) { desc.textContent = desc.dataset.desc; continue; }
    desc.textContent = `Consigue ${formatNumber(st.need)} puntos en ${getMode(st.after).name}`;
    card.style.setProperty('--lp', Math.min(1, st.have / st.need).toFixed(3));
    const best = card.querySelector('.mode-best');
    best.innerHTML = `<i class="lock-bar"><em></em></i>${formatNumber(st.have)} / ${formatNumber(st.need)}`;
  }
}
