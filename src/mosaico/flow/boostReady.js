import { boostOpen } from '../progress/boostOpen.js';
import { boostCount } from '../store/boostCount.js';
import { coins } from '../store/coins.js';
import { mz } from './state.js';

/** ¿Se puede usar ya este potenciador (abierto, válido aquí y con unidades o monedas para comprarlo)? */
export function boostReady(b) {
  if (!boostOpen(b) || (b.level && mz.kind !== 'level')) return false;
  return boostCount(b.id) > 0 || coins() >= b.price;
}
