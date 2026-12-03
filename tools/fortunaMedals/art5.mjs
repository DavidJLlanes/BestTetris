import { gem, spark } from './defs.mjs';

/** Carta de talismán con un relleno (para las ediciones). */
const card = (x, y, s, fill, rot = 0, extra = '') => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
  <rect x="-24" y="-32" width="48" height="64" rx="7" fill="${fill}" stroke="url(#metal)" stroke-width="3"/>${extra}${gem(0, 0, 12)}</g>`;

const rainbow = `<linearGradient id="rb" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ff5c7a"/><stop offset=".25" stop-color="#ffd34f"/><stop offset=".5" stop-color="#5cff9d"/><stop offset=".75" stop-color="#46e6ff"/><stop offset="1" stop-color="#c07bff"/></linearGradient>`;

/** Banderín de desafío. */
const flag = (x, y, s, fill = 'url(#violet)') => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-16.5" y="-36" width="5" height="72" rx="2.5" fill="url(#metalV)"/><path d="M-12 -32Q6 -38 20 -30Q30 -24 22 -16Q10 -8 -12 -12Z" fill="${fill}" stroke="url(#metal)" stroke-width="2.4" stroke-linejoin="round"/></g>`;

/** Ilustraciones de los trofeos de la quinta hornada de Fortuna. */
export const ART5 = {
  'f-edition': () => `${card(64, 64, 1.2, 'url(#stone)', -6, '<path d="M-24 -10L24 -26V-14L-24 2Z" fill="#fff" opacity=".25"/>')}${spark(94, 30, 6, '#bff3ff')}`,
  'f-poly': () => `<defs>${rainbow}</defs>${card(64, 64, 1.25, 'url(#rb)', 6)}${spark(30, 34, 6, '#ffe08a')}`,
  'f-negative': () => `<g filter="invert(1)">${card(64, 64, 1.2, '#f2eeff', 0)}</g><circle cx="64" cy="64" r="12" fill="#1a0f3a"/>${gem(64, 64, 10, '#e8ddff')}`,
  'f-coll50': () => `${[[-30, -8], [-10, 4], [10, -4], [30, 8]].map(([dx, r]) => card(64 + dx, 66, .78, 'url(#stone)', r)).join('')}`,
  'f-chall': () => `${flag(66, 66, 1.35)}`,
  'f-challall': () => `${[[-30, 0], [0, -1], [30, 0]].map(([dx], i) => flag(58 + dx, 70 - (i === 1 ? 10 : 0), .9, ['#ff5c7a', 'url(#violet)', '#46e6ff'][i])).join('')}${spark(64, 18, 7, '#ffe08a')}`,
};
