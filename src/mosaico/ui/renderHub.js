import { $ } from '../../util/dom.js';
import { formatNumber } from '../../util/formatNumber.js';
import { getMosaico } from '../store/mosaicoStore.js';
import { miniBoardSvg } from './miniBoardSvg.js';
import { renderMap } from './map/renderMap.js';
import { coins } from '../store/coins.js';
import { COIN_ICON } from './boost/boostIcons.js';

/** Rellena el inicio de Mosaico: mapa del barrio, récord de la partida libre y monedas. */
export function renderHub() {
  const best = getMosaico().best.free || 0;
  $('mz-free-best').textContent = best ? `Récord ${formatNumber(best)}` : 'Hasta que no quepa nada';
  const art = $('mz-free-art');
  if (!art.firstChild) art.innerHTML = miniBoardSvg();
  $('mz-shop-coins').innerHTML = `${COIN_ICON}${coins()}`;
  renderMap();
}
