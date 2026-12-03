import { SHAPES } from '../../config/shapes.js';
import { COLORS } from '../../config/colors.js';

/** Pieza en miniatura (SVG) con los colores de la paleta activa, recortada a sus bloques. */
export function pieceSvg(type) {
  const m = SHAPES[type], cells = [];
  m.forEach((row, y) => row.forEach((v, x) => { if (v) cells.push([x, y]); }));
  const xs = cells.map((c) => c[0]), ys = cells.map((c) => c[1]);
  const x0 = Math.min(...xs), y0 = Math.min(...ys), w = Math.max(...xs) - x0 + 1, h = Math.max(...ys) - y0 + 1;
  const [a, b] = COLORS[type];
  const rects = cells.map(([x, y]) => `<rect x="${(x - x0) * 10 + 0.6}" y="${(y - y0) * 10 + 0.6}" width="8.8" height="8.8" rx="2.2" fill="${a}" stroke="${b}" stroke-width="1.2"/>`).join('');
  return `<svg class="pc-svg" viewBox="0 0 ${w * 10} ${h * 10}" style="--pw:${w}" aria-hidden="true">${rects}</svg>`;
}
