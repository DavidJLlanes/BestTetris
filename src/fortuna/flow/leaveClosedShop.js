import { replaceOverlay } from '../../ui/overlays.js';
import { getRun } from '../run/fortunaStore.js';
import { openSala } from './openSala.js';

/**
 * Se ha vuelto (atrás) a una tienda que ya se cerró: en su lugar va la sala de la ronda que toca o,
 * sin partida en marcha, el inicio de Fortuna. Así nunca queda una tienda vieja sin salida.
 */
export function leaveClosedShop() {
  const run = getRun();
  if (run && (run.phase === 'intro' || run.phase === 'play')) openSala({ fromShop: true });
  else replaceOverlay('ov-fortuna');
}
