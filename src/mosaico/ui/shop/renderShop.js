import { $ } from '../../../util/dom.js';
import { BOOSTERS } from '../../config/boosters.js';
import { boostOpen } from '../../progress/boostOpen.js';
import { boostCount } from '../../store/boostCount.js';
import { coins } from '../../store/coins.js';
import { BOOST_ICONS, COIN_ICON } from '../boost/boostIcons.js';

/** Tienda de potenciadores: qué hace cada uno, cuántos tienes y su precio (o en qué nivel se abre). */
export function renderShop() {
  const money = coins();
  $('msh-coins').innerHTML = `<small>Monedas</small><b class="msh-money">${COIN_ICON}${money}</b>`;
  $('msh-list').innerHTML = BOOSTERS.map((b) => {
    const open = boostOpen(b), n = boostCount(b.id);
    const act = open
      ? `<button class="btn msh-buy" data-buy="${b.id}"${money < b.price ? ' aria-disabled="true"' : ''}>${COIN_ICON}${b.price}</button>`
      : `<span class="msh-lock">${BOOST_ICONS.lock}Nivel ${b.from}</span>`;
    return `<li class="msh-item${open ? '' : ' locked'}"><i class="msh-ic">${BOOST_ICONS[b.id]}</i><div class="msh-text"><b>${b.name}${open ? `<em>×${n}</em>` : ''}</b><small>${b.desc}</small></div>${act}</li>`;
  }).join('');
}
