import { $ } from '../../../util/dom.js';
import { barItems } from './barItems.js';
import { BOOST_ICONS } from './boostIcons.js';
import { barCache } from './barCache.js';

/** Monta los botones de la barra de potenciadores al empezar una partida. */
export function resetBar() {
  const items = barItems();
  $('mz-boost').innerHTML = items.map((b) => `<button class="mz-bt${b.locked ? ' locked' : ''}" data-boost="${b.id}" aria-label="${b.name}" title="${b.name}">${BOOST_ICONS[b.locked ? 'lock' : b.id]}<span class="mz-bt-n"></span></button>`).join('');
  $('mz-boost').style.setProperty('--n', items.length);
  barCache.key = '';
  barCache.items = items;
}
