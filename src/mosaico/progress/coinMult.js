import { BARRIOS } from '../config/barrios.js';
import { VENUES, LIGHT_BONUS } from '../config/venues.js';
import { barrioLit } from './barrioLit.js';

/** Multiplicador de monedas: 1 más LIGHT_BONUS por cada barrio que brilla entero. */
export function coinMult() {
  const full = BARRIOS.filter((_, b) => barrioLit(b) === VENUES.length).length;
  return 1 + full * LIGHT_BONUS;
}
