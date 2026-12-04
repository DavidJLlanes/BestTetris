import { COLORS } from '../../../config/colors.js';

const TILE = {
  gem: (x, y) => `<path d="M${x + 5} ${y + 2.2}l2.6 2.2-2.6 3.4-2.6-3.4z" fill="#bff7ff"/>`,
  ice: (x, y, t) => `<rect x="${x + 1}" y="${y + 1}" width="8" height="8" rx="2" fill="rgba(205,245,255,${t.n > 1 ? 0.7 : 0.45})" stroke="#fff" stroke-width="${t.n > 1 ? 1 : 0.5}"/>`,
  stone: (x, y) => `<rect x="${x + 1}" y="${y + 1}" width="8" height="8" rx="2" fill="#6f6a8a"/><path d="M${x + 3} ${y + 4}l2 1 2-1.5M${x + 3.5} ${y + 7}l3-.5" stroke="#3f3a58" stroke-width=".7" fill="none"/>`,
  lock: (x, y) => `<path d="M${x + 2} ${y + 2}l6 6M${x + 8} ${y + 2}l-6 6" stroke="#d2c8ff" stroke-width="1"/><rect x="${x + 3.5}" y="${y + 4.5}" width="3" height="2.6" rx=".6" fill="#ffd34f"/>`,
  bomb: (x, y, t) => `<circle cx="${x + 5}" cy="${y + 5.5}" r="3.2" fill="#1a1430"/><text x="${x + 5}" y="${y + 6.8}" font-size="3.6" font-weight="900" fill="#fff" text-anchor="middle">${t.n}</text>`,
};

/** Dibujo del tablero de salida de un nivel: bloques y obstáculos que ya trae. */
export function presetSvg(size, preset, tiles = {}) {
  const cells = [];
  for (let i = 0; i < size * size; i++) {
    const x = (i % size) * 10, y = Math.floor(i / size) * 10, c = COLORS[preset[i]], t = tiles[i];
    cells.push(c ? `<rect x="${x + 1}" y="${y + 1}" width="8" height="8" rx="2" fill="${c[0]}"/>` : t && t.k === 'stone' ? '' : `<rect x="${x + 1.5}" y="${y + 1.5}" width="7" height="7" rx="2" fill="rgba(255,255,255,.06)"/>`);
    if (t) cells.push(TILE[t.k](x, y, t));
  }
  return `<svg viewBox="0 0 ${size * 10} ${size * 10}" aria-hidden="true">${cells.join('')}</svg>`;
}
