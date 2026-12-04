import { $ } from '../../util/dom.js';
import { formatNumber } from '../../util/formatNumber.js';
import { getMosaico } from '../store/mosaicoStore.js';
import { miniBoardSvg } from './miniBoardSvg.js';

/** Rellena el inicio de Mosaico: récord de la partida libre y su dibujo. */
export function renderHub() {
  const best = getMosaico().best.free || 0;
  $('mz-hub-best').textContent = best ? `Récord ${formatNumber(best)}` : '';
  const art = $('mz-free-art');
  if (!art.firstChild) art.innerHTML = miniBoardSvg();
}
