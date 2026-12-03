import { pushOverlay, topOverlay } from '../../ui/overlays.js';
import { $ } from '../../util/dom.js';
import { getRun } from '../run/fortunaStore.js';
import { openPack } from './openPack.js';

/** Pantalla de la sala: las tres rondas, la que toca ahora y tus talismanes. */
export function openSala() {
  if (topOverlay() === $('ov-fsala')) return;
  pushOverlay('ov-fsala');
  const run = getRun();
  if (run && run.pack) openPack(run.pack.kind, run.pack.from); // un sobre regalado sin elegir
}
