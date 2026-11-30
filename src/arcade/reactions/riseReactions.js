import { on } from '../../app/bus.js';
import { playSfx } from '../../audio/index.js';
import { impact } from '../../effects/impact.js';
import { vibrate } from '../../input/haptics.js';
import { app } from '../../app/state.js';

/** Filas que suben desde abajo (Rompemuros y Gemas): tic de aviso y un golpe seco al subir. */
export function riseReactions() {
  on('riseWarn', () => playSfx('cTick'));
  on('arcadeRise', () => { impact(2, app.settings.shake); vibrate(12); });
}
