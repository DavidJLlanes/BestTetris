import { $ } from '../../util/dom.js';
import { formatNumber } from '../../util/formatNumber.js';
import { getMosaico } from '../store/mosaicoStore.js';
import { miniBoardSvg } from './miniBoardSvg.js';
import { renderMap } from './map/renderMap.js';

/** Rellena el inicio de Mosaico: mapa del barrio y récord de la partida libre. */
export function renderHub() {
  const best = getMosaico().best.free || 0;
  $('mz-free-best').textContent = best ? `Récord ${formatNumber(best)}` : 'Hasta que no quepa nada';
  const art = $('mz-free-art');
  if (!art.firstChild) art.innerHTML = miniBoardSvg();
  renderMap();
}
