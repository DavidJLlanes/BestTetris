import { $ } from '../../../util/dom.js';
import { BARRIOS } from '../../config/barrios.js';
import { VENUES, LIGHT_BONUS, venuePrice } from '../../config/venues.js';
import { boosterById } from '../../config/boosters.js';
import { venueLit } from '../../progress/venueLit.js';
import { barrioOpen } from '../../progress/barrioOpen.js';
import { coinMult } from '../../progress/coinMult.js';
import { coins } from '../../store/coins.js';
import { COIN_ICON } from '../boost/boostIcons.js';
import { skylineSvg } from '../map/skylineSvg.js';
import { mapState } from '../map/mapState.js';

const ICON = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;

/** Pantalla para iluminar el barrio: su silueta con los letreros y los cinco locales con su precio. */
export function renderCity() {
  const b = mapState.barrio, B = BARRIOS[b], open = barrioOpen(b), money = coins();
  const on = VENUES.map((_, k) => venueLit(b, k)), n = on.filter(Boolean).length;
  const card = $('ov-mcity').querySelector('.mzcity');
  card.style.setProperty('--ba', B.a); card.style.setProperty('--bb', B.b);
  $('mc-kicker').textContent = `Barrio ${b + 1} de ${BARRIOS.length} · ${n} de ${VENUES.length} locales`;
  $('mc-title').textContent = B.name;
  $('mc-coins').innerHTML = `<small>Monedas</small><b class="msh-money">${COIN_ICON}${money}</b>`;
  const sky = () => { const r = $('mc-sky').getBoundingClientRect(); $('mc-sky').innerHTML = skylineSvg(b, open ? 0.1 + (n / VENUES.length) * 0.75 : 0, r.width ? r.height / r.width : 0.5, on); };
  sky(); requestAnimationFrame(sky);
  const pct = Math.round(LIGHT_BONUS * 100), mult = coinMult().toFixed(1).replace('.', ',');
  $('mc-bonus').innerHTML = n === VENUES.length
    ? `<b>¡El barrio brilla entero!</b> Ganas un ${pct} % más de monedas. Ahora mismo, ×${mult}.`
    : open ? `Enciende los cinco locales y ganarás un ${pct} % más de monedas para siempre (ahora ×${mult}).` : 'Llega a este barrio para poder iluminarlo.';
  $('mc-venues').innerHTML = VENUES.map((v, k) => {
    const price = venuePrice(b, k), gift = boosterById(v.gift).name;
    const act = on[k] ? '<span class="mc-on">Encendido</span>'
      : open ? `<button class="btn msh-buy" data-venue="${k}"${money < price ? ' aria-disabled="true"' : ''}>${COIN_ICON}${price}</button>`
        : '<span class="msh-lock">Cerrado</span>';
    return `<li class="mc-venue${on[k] ? ' lit' : ''}"><i class="msh-ic">${ICON(v.icon)}</i><div class="msh-text"><b>${v.name}</b><small>Regala 1 ${gift}</small></div>${act}</li>`;
  }).join('');
}
