import { SHAPES } from '../config/shapes.js';
import { COLORS } from '../../config/colors.js';

/** Dibujo pequeño de una forma (SVG) para los avisos de pieza nueva. */
export function shapeIcon(id) {
  const rows = SHAPES[id].rows, c = COLORS[SHAPES[id].color][0], w = Math.max(...rows.map((r) => r.length)), h = rows.length;
  const cells = rows.flatMap((r, y) => [...r].map((ch, x) => (ch === '#' ? `<rect x="${x * 6 + .5}" y="${y * 6 + .5}" width="5" height="5" rx="1.2" fill="${c}"/>` : ''))).join('');
  return `<svg class="mz-shape" viewBox="0 0 ${w * 6} ${h * 6}" aria-hidden="true">${cells}</svg>`;
}

/** Nombre de una forma con mayúscula inicial. */
export const shapeName = (id) => { const n = id === 'escalon' ? 'escalón' : id; return n[0].toUpperCase() + n.slice(1); };
