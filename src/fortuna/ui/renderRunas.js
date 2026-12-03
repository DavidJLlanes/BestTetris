import { runaCard } from './runaCard.js';
import { runaById, RUNA_SLOTS } from '../runas/index.js';

/**
 * Tus runas fuera de la partida. Las de entre rondas llevan botón «Usar»; las de ronda dicen que
 * se usan jugando. Los huecos libres van juntos en una tarjeta.
 */
export function renderRunas(el, run, slotsEl = null) {
  const runas = run.runas || [], slots = run.runaSlots || RUNA_SLOTS;
  const cards = runas.map((id, i) => runaCard(id, {
    extra: runaById(id).when === 'shop' ? `<button class="btn small fuse" data-use-runa="${i}">Usar</button>` : '<small class="fuse-later">En la ronda</small>',
  }));
  const free = slots - runas.length;
  if (free > 0) cards.push(`<div class="ft empty"><span class="ft-ico">${'<i></i>'.repeat(free)}</span><span class="ft-text"><small>${free === 1 ? 'Hueco libre' : `${free} huecos libres`} para runas: salen en sobres y en la tienda, y se gastan al usarlas.</small></span></div>`);
  el.innerHTML = cards.join('');
  if (slotsEl) slotsEl.textContent = `${runas.length}/${slots}`;
}
