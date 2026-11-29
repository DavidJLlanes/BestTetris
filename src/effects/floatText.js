import { fx } from './state.js';
import { freeTextSlot } from './freeTextSlot.js';

/** Texto que aparece sobre el tablero y se desvanece. offset en filas (baja si ese sitio está ocupado). */
export function floatText(title, sub = '', color = '#fff', scale = 1, offset = 0) {
  fx.texts.push({ title, sub, color, scale, offset: freeTextSlot(offset), t: 0 });
}
