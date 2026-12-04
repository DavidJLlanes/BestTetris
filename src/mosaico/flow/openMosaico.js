import { pushOverlay, showOverlay } from '../../ui/overlays.js';
import { leaveMosaico } from './leaveMosaico.js';

/** Abre el inicio de Mosaico (desde la tarjeta del menú, o al salir de una partida). */
export function openMosaico({ fromGame = false } = {}) {
  if (fromGame) { leaveMosaico(); showOverlay('ov-menu'); }
  pushOverlay('ov-mosaico');
}
