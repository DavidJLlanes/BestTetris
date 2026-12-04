import { BARRIOS } from '../../config/barrios.js';
import { playSfx } from '../../../audio/index.js';
import { $ } from '../../../util/dom.js';
import { mapState } from './mapState.js';
import { renderMap } from './renderMap.js';

/** Pasa al barrio anterior (-1) o siguiente (1) del mapa, con un deslizado. */
export function stepBarrio(d) {
  const b = Math.max(0, Math.min(BARRIOS.length - 1, mapState.barrio + d));
  if (b === mapState.barrio) { playSfx('denied'); return; }
  mapState.barrio = b;
  playSfx('ui');
  renderMap();
  const el = $('mz-levels');
  el.classList.remove('slide-l', 'slide-r'); void el.offsetWidth; el.classList.add(d > 0 ? 'slide-l' : 'slide-r');
}
