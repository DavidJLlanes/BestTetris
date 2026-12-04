import { talismanById } from '../talismans/index.js';
import { sellPrice } from './talismanPrice.js';

/** Lo que te dan por un talismán que llevas: la mitad de su precio, o 1 si es de alquiler (costó 1). */
export const sellValue = (run, t) => (t.stk === 'alquiler' ? 1 : sellPrice(run, talismanById(t.id), t.ed));
