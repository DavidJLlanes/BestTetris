import { COLORS } from '../../../config/colors.js';

/** Dibujo del tablero de salida de un nivel (tamaño y bloques que ya trae). */
export function presetSvg(size, preset) {
  const cells = [];
  for (let i = 0; i < size * size; i++) {
    const x = (i % size) * 10, y = Math.floor(i / size) * 10, c = COLORS[preset[i]];
    cells.push(c ? `<rect x="${x + 1}" y="${y + 1}" width="8" height="8" rx="2" fill="${c[0]}"/>` : `<rect x="${x + 1.5}" y="${y + 1.5}" width="7" height="7" rx="2" fill="rgba(255,255,255,.06)"/>`);
  }
  return `<svg viewBox="0 0 ${size * 10} ${size * 10}" aria-hidden="true">${cells.join('')}</svg>`;
}
