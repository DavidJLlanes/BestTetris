import { pushOverlay, replaceOverlay, topOverlay } from '../../ui/overlays.js';
import { $ } from '../../util/dom.js';
import { getRun } from '../run/fortunaStore.js';
import { openPack } from './openPack.js';

/**
 * Pantalla de la sala: las tres rondas, la que toca ahora y tus talismanes. Desde la tienda
 * ({ fromShop }) la sustituye: volver atrás no puede llevar a una tienda ya cerrada.
 */
export function openSala({ fromShop = false } = {}) {
  if (topOverlay() === $('ov-fsala')) return;
  if (fromShop) replaceOverlay('ov-fsala'); else pushOverlay('ov-fsala');
  const run = getRun();
  if (run && run.pack) openPack(run.pack.kind, run.pack.from); // un sobre regalado sin elegir
}
