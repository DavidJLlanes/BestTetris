import { fx } from './state.js';

/** Las casillas recién puestas rebotan un instante. */
export function spawnPlace(result) {
  result.placed.forEach((i) => fx.pops.set(i, 0));
}
