import { usedSlots } from '../ediciones/usedSlots.js';
import { talismanCard } from './talismanCard.js';

/**
 * Tus talismanes en orden (se aplican de izquierda a derecha) y los huecos libres. Con
 * { selectable } cada uno es un botón (para venderlo en la tienda); sel = hueco elegido.
 */
export function renderMine(el, run, { slotsEl = null, selectable = false, sel = null } = {}) {
  const cards = run.talismans.map((t, i) => talismanCard(t.id, {
    v: t.v, ed: t.ed, stk: t.stk, left: t.left, tag: selectable ? 'button' : 'div', attrs: `data-slot="${i}"${sel === i ? ' aria-pressed="true"' : ''}`,
  }));
  const free = run.slots - usedSlots(run); // los huecos libres van juntos en una sola tarjeta
  if (free > 0) cards.push(`<div class="ft empty"><span class="ft-ico">${'<i></i>'.repeat(Math.min(free, 6))}</span><span class="ft-text"><small>${free === 1 ? 'Te queda 1 hueco libre' : `Te quedan ${free} huecos libres`}. Los talismanes se compran en la tienda y se aplican de izquierda a derecha.</small></span></div>`);
  el.innerHTML = cards.join('');
  if (slotsEl) slotsEl.textContent = `${usedSlots(run)}/${run.slots}`;
}
