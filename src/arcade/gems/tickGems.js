import { tickRise } from '../shared/tickRise.js';
import { riseRow } from '../shared/riseRow.js';
import { GEMS, gemRise } from './config.js';
import { tickCascade } from './tickCascade.js';

/** Un paso de Gemas a juego: la cascada y, cada poco, una fila de gemas sueltas que sube desde abajo. */
export function tickGems(g, dt) {
  tickCascade(g, dt);
  if (g.over) return;
  tickRise(g, dt, gemRise(g.level), (gg) => riseRow(gg, GEMS.colors, 2), (gg) => !!gg.custom.cascade);
}
