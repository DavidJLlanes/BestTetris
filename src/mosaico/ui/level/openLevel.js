import { pushOverlay } from '../../../ui/overlays.js';
import { openMosaico } from '../../flow/openMosaico.js';
import { renderLevel } from './renderLevel.js';
import { levelState } from './levelState.js';

/** Abre la ficha del nivel n encima del mapa (desde una partida, vuelve antes al mapa). */
export function openLevel(n, { fromGame = false } = {}) {
  if (fromGame) openMosaico({ fromGame: true });
  levelState.n = n;
  renderLevel(n);
  pushOverlay('ov-mlevel');
}
