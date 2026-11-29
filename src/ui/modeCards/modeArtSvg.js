import { MODE_ART } from '../../config/modeArt.js';
import { ARCADE_ART } from './arcadeArt.js';

const W = 6, H = 5, C = 10, G = 1.4; // casillas de 10 con junta de 1,4

const cell = (ch, x, y) => {
  const px = x * C + G / 2, py = y * C + G / 2, s = C - G;
  if (ch === 's') return `<path class="art-star" d="M${px + s / 2} ${py + 1}l1.5 3 3.2.4-2.4 2.2.7 3.2-3-1.7-3 1.7.7-3.2-2.4-2.2 3.2-.4z"/>`;
  const cls = { a: 'art-a', b: 'art-b', w: 'art-w', r: 'art-r', g: 'art-g' }[ch];
  return cls ? `<rect class="${cls}" x="${px}" y="${py}" width="${s}" height="${s}" rx="1.8"/>` : '';
};

/** Ilustración SVG de un modo (ver config/modeArt.js). Los colores salen de las variables de la tarjeta. */
export function modeArtSvg(id) {
  const rows = MODE_ART[id];
  if (!rows) return '';
  const body = rows.flatMap((row, y) => [...row].map((ch, x) => cell(ch, x, y))).join('') + (ARCADE_ART[id] || '');
  return `<svg class="mode-art" viewBox="0 0 ${W * C} ${H * C}" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${body}</svg>`;
}
