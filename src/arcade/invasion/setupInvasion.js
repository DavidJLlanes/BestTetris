import { newWave } from './newWave.js';

/** Estado inicial de Invasión: sin disparos ni bombas y la primera oleada lista. */
export function setupInvasion(g) {
  Object.assign(g.custom, { shots: [], bombs: [], cooldown: 0, pause: 0, wave: 0, seenLines: 0 });
  g.stats.waves = 0;
  newWave(g);
}
