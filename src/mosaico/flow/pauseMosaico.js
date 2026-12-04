import { app } from '../../app/state.js';
import { playSfx } from '../../audio/index.js';
import { showOverlay, hideOverlays } from '../../ui/overlays.js';
import { mz } from './state.js';
import { fx } from '../fx/state.js';

/** Pausa: la pieza que se arrastraba vuelve a la bandeja. */
export function pauseMosaico() {
  if (app.screen !== 'mosaico' || !mz.game || mz.game.over) return;
  mz.drag = null; fx.back = null;
  app.screen = 'mpause';
  playSfx('ui');
  showOverlay('ov-mpause');
}

export function resumeMosaico() {
  if (app.screen !== 'mpause') return;
  hideOverlays();
  app.screen = 'mosaico';
}
