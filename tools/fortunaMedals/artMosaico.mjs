import { gem, spark } from './defs.mjs';

const C = { I: '#46e6ff', O: '#ffd34f', T: '#c07bff', S: '#5cff9d', Z: '#ff5c7a', J: '#5c8bff', L: '#ffb070' };

/** Tesela de neón (bloque de Mosaico) con brillo. */
const tile = (x, y, s, c) => `<g filter="url(#glow)"><rect x="${x}" y="${y}" width="${s}" height="${s}" rx="${s * 0.22}" fill="${c}" stroke="#fff" stroke-opacity=".7" stroke-width="1.2"/><rect x="${x + s * 0.14}" y="${y + s * 0.12}" width="${s * 0.72}" height="${s * 0.22}" rx="${s * 0.1}" fill="#fff" opacity=".35"/></g>`;
/** Placa de metal (marco del trofeo) con tablero oscuro. */
const plate = (r = 40) => `<rect x="${64 - r}" y="${64 - r}" width="${r * 2}" height="${r * 2}" rx="${r * 0.28}" fill="#120c34" stroke="url(#metal)" stroke-width="5"/>`;
/** Rejilla de teselas: cells = [[col, fila, color]] sobre una placa de n×n. */
const grid = (n, cells, r = 40) => { const s = (r * 2 - 12) / n; return plate(r) + cells.map(([x, y, c]) => tile(64 - r + 6 + x * s + 1, 64 - r + 6 + y * s + 1, s - 2, c)).join(''); };
const num = (t, y = 72, size = 30) => `<text x="64" y="${y}" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="${size}" fill="url(#metalV)" stroke="#2a0b5c" stroke-width="2" paint-order="stroke">${t}</text>`;
const star = (x, y, r, fill = 'url(#metal)') => { const p = Array.from({ length: 10 }, (_, i) => { const a = (i * Math.PI) / 5 - Math.PI / 2, k = i % 2 ? r * 0.45 : r; return `${(x + Math.cos(a) * k).toFixed(1)},${(y + Math.sin(a) * k).toFixed(1)}`; }); return `<polygon points="${p.join(' ')}" fill="${fill}" stroke="#fff" stroke-opacity=".6" stroke-width="1.2" filter="url(#glow)"/>`; };
const crown = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-22 10H22L26 -14L10 -2L0 -20L-10 -2L-26 -14Z" fill="url(#metal)" stroke="#fff" stroke-opacity=".6" stroke-width="1.5"/><rect x="-22" y="10" width="44" height="7" rx="2" fill="url(#metalV)"/>${gem(0, -6, 5)}</g>`;
const beam = (row, n, c) => `<rect x="${row ? 22 : 64 - 6}" y="${row ? 64 - 6 : 22}" width="${row ? 84 : 12}" height="${row ? 12 : 84}" rx="6" fill="${c}" opacity=".55" filter="url(#glow)"/>`;
const bulb = (x, y, s, on = true) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -22A14 14 0 0 0 -8 4C-6 6 -5 8 -5 11H5C5 8 6 6 8 4A14 14 0 0 0 0 -22Z" fill="${on ? '#ffe08a' : '#3a3370'}" stroke="url(#metal)" stroke-width="3" ${on ? 'filter="url(#glow)"' : ''}/><rect x="-6" y="12" width="12" height="8" rx="2" fill="url(#metalV)"/></g>`;
const sky = (lit) => `<rect x="20" y="30" width="88" height="70" rx="12" fill="#120c34" stroke="url(#metal)" stroke-width="4"/>${[[28, 62, 14], [44, 48, 12], [58, 40, 14], [74, 54, 12], [88, 46, 12]].map(([x, y, w], i) => `<rect x="${x}" y="${y}" width="${w}" height="${96 - y}" fill="#1e1652"/>${Array.from({ length: 4 }, (_, k) => `<rect x="${x + 3}" y="${y + 5 + k * 10}" width="3" height="4" fill="${i < lit ? (k % 2 ? C.O : C.T) : '#2e2864'}"/><rect x="${x + w - 6}" y="${y + 5 + k * 10}" width="3" height="4" fill="${i < lit ? C.I : '#2e2864'}"/>`).join('')}`).join('')}`;
const card = (x, y, rot, c) => `<g transform="rotate(${rot} ${x + 16} ${y + 22})"><rect x="${x}" y="${y}" width="32" height="44" rx="5" fill="${c}" stroke="url(#metal)" stroke-width="3" filter="url(#glow)"/><circle cx="${x + 16}" cy="${y + 19}" r="8" fill="#fff" opacity=".45"/></g>`;
const snow = (x, y, r) => `<g stroke="#e6fbff" stroke-width="3" stroke-linecap="round" filter="url(#glow)">${[0, 60, 120].map((a) => `<path d="M${x} ${y - r}V${y + r}" transform="rotate(${a} ${x} ${y})"/>`).join('')}</g>`;

/** Ilustraciones de los trofeos de Mosaico. */
export const ARTM = {
  'm-first': () => `${grid(4, [[0, 3, C.S]])}${spark(96, 34, 6, '#fff')}`,
  'm-double': () => `${grid(4, [[0, 1, C.I], [1, 1, C.I], [2, 1, C.T], [3, 1, C.I], [2, 0, C.T], [2, 2, C.T], [2, 3, C.T]])}${beam(true, 1, C.I)}${beam(false, 1, C.T)}`,
  'm-combo3': () => `${plate()}${num('×3', 78, 38)}`,
  'm-gem': () => `${plate()}${gem(64, 64, 26, 'url(#violet)')}`,
  'm-ice': () => `${plate()}${tile(36, 36, 56, '#9fe8ff')}${snow(64, 64, 18)}`,
  'm-lock': () => `${plate()}<path d="M48 58V48A16 16 0 0 1 80 48" fill="none" stroke="url(#metalV)" stroke-width="7" stroke-linecap="round" transform="rotate(-18 48 58)"/><rect x="40" y="58" width="48" height="36" rx="8" fill="url(#metal)" stroke="#fff" stroke-opacity=".5"/><circle cx="64" cy="74" r="5" fill="#2a0b5c"/>`,
  'm-bomb': () => `${plate()}<circle cx="60" cy="70" r="22" fill="#2a2458" stroke="url(#metal)" stroke-width="4"/><path d="M74 52Q84 40 94 40" fill="none" stroke="url(#metalV)" stroke-width="4"/><path d="M50 70H70" stroke="#5cff9d" stroke-width="5" stroke-linecap="round" filter="url(#glow)"/>${spark(96, 38, 7, '#ffe08a')}`,
  'm-boost': () => `${plate()}<g transform="rotate(-35 64 64)"><rect x="40" y="36" width="48" height="20" rx="5" fill="url(#metal)"/><rect x="59" y="54" width="10" height="40" rx="4" fill="url(#metalV)"/></g>${spark(90, 90, 6, '#ffe08a')}`,
  'm-light': () => `${sky(1)}${bulb(64, 40, 0.9)}`,
  'm-daily': () => `${plate()}<circle cx="64" cy="64" r="18" fill="#ffd34f" filter="url(#glow)"/>${Array.from({ length: 8 }, (_, i) => `<path d="M64 30V38" stroke="#ffe08a" stroke-width="4" stroke-linecap="round" transform="rotate(${i * 45} 64 64)"/>`).join('')}`,
  'm-card': () => `${card(46, 40, -6, C.T)}`,
  'm-boss1': () => `${grid(3, [[0, 2, C.I], [1, 2, C.S], [2, 2, C.I]])}${crown(64, 52, 1.1)}`,
  'm-perfect': () => `${grid(4, [])}${spark(64, 64, 22, '#fff')}${spark(40, 40, 6, '#ffe9a8')}${spark(88, 88, 6, '#ffe9a8')}`,
  'm-triple': () => `${grid(4, [[0, 0, C.L], [1, 0, C.L], [2, 0, C.L], [3, 0, C.L], [0, 1, C.L], [0, 2, C.L], [0, 3, C.L], [1, 2, C.Z], [2, 2, C.Z], [3, 2, C.Z]])}${beam(true, 1, C.L)}`,
  'm-combo6': () => `${plate()}${num('×6', 78, 38)}${spark(92, 36, 6)}`,
  'm-free5k': () => `${plate()}${num('5K', 76, 34)}`,
  'm-stars100': () => `${plate()}${star(64, 56, 26)}${num('100', 102, 16)}`,
  'm-bright': () => `${sky(5)}${spark(30, 26, 6, '#ffe08a')}${spark(100, 30, 5, '#fff')}`,
  'm-daily7': () => `${plate()}<text x="64" y="80" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="44" fill="#ffb070" filter="url(#glow)">7</text>${Array.from({ length: 7 }, (_, i) => `<circle cx="${34 + i * 10}" cy="98" r="3.5" fill="#ffd34f"/>`).join('')}`,
  'm-3stars': () => `${plate()}${star(40, 64, 14)}${star(64, 54, 18)}${star(88, 64, 14)}`,
  'm-level100': () => `${grid(4, [[0, 3, C.J], [1, 3, C.J], [2, 3, C.J], [3, 3, C.J]])}${num('100', 66, 30)}`,
  'm-level200': () => `${grid(4, [[0, 3, C.L], [1, 3, C.L], [2, 3, C.L], [3, 3, C.L], [0, 2, C.L], [3, 2, C.L]])}${num('200', 62, 30)}`,
  'm-free20k': () => `${plate()}${num('20K', 76, 32)}${spark(96, 34, 7, '#ffe08a')}`,
  'm-combo10': () => `${plate()}${num('×10', 78, 34)}${spark(32, 34, 6)}${spark(96, 94, 6)}`,
  'm-quad': () => `${grid(4, [[0, 0, C.Z], [1, 0, C.Z], [2, 0, C.Z], [3, 0, C.Z], [0, 3, C.Z], [1, 3, C.Z], [2, 3, C.Z], [3, 3, C.Z], [0, 1, C.Z], [0, 2, C.Z], [3, 1, C.Z], [3, 2, C.Z]])}${gem(64, 64, 12)}`,
  'm-album': () => `${card(26, 46, -14, C.Z)}${card(48, 38, 0, C.O)}${card(70, 46, 14, C.I)}`,
  'm-stars450': () => `${plate()}${star(44, 50, 14)}${star(84, 50, 14)}${star(64, 82, 18)}`,
  'm-pure': () => `${plate()}${crown(64, 58, 1)}<path d="M40 92H88" stroke="#5cff9d" stroke-width="5" stroke-linecap="round" filter="url(#glow)"/>`,
  'm-city': () => `${sky(5)}${crown(64, 30, 0.9)}`,
  'm-allstars': () => `${plate(44)}${Array.from({ length: 9 }, (_, i) => star(38 + (i % 3) * 26, 38 + Math.floor(i / 3) * 26, 10)).join('')}`,
  'm-alllit': () => `${sky(5)}${bulb(40, 30, 0.6)}${bulb(64, 26, 0.7)}${bulb(88, 30, 0.6)}`,
};
