import { pushOverlay } from '../../../ui/overlays.js';
import { dailyLevel } from '../../daily/dailyLevel.js';
import { renderLevel } from '../level/renderLevel.js';
import { levelState } from '../level/levelState.js';

/** Abre la ficha del reto del día encima del inicio de Mosaico. */
export function openDaily() {
  levelState.kind = 'daily';
  renderLevel(dailyLevel());
  pushOverlay('ov-mlevel');
}
