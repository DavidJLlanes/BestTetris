import { pushOverlay, topOverlay } from '../../ui/overlays.js';
import { $ } from '../../util/dom.js';

/** Pantalla de la sala: las tres rondas, la que toca ahora y tus talismanes. */
export function openSala() {
  if (topOverlay() === $('ov-fsala')) return;
  pushOverlay('ov-fsala');
}
