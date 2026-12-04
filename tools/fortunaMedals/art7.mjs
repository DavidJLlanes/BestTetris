import { gem, spark } from './defs.mjs';

/** Estrella de Fortuna (ocho puntas) con gema. */
const star = (x, y, s, fill = 'url(#metal)') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="${Array.from({ length: 16 }, (_, i) => { const a = i * Math.PI / 8 - Math.PI / 2, r = i % 2 ? 13 : 30; return `${i ? 'L' : 'M'}${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`; }).join('')}Z" fill="${fill}" stroke="#5a3108" stroke-width="1.5" stroke-linejoin="round"/>${gem(0, 0, 9)}</g>`;

/** Casita (alquiler). */
const house = `<path d="M30 62L64 30L98 62V100H30Z" fill="url(#stone)" stroke="url(#metal)" stroke-width="5" stroke-linejoin="round"/><path d="M56 100V76H72V100" fill="url(#metal)"/>`;

/** Ilustraciones de los trofeos de la séptima hornada de Fortuna. */
export const ART7 = {
  'f-runs10': () => `${star(64, 64, 1.3)}<circle cx="96" cy="96" r="16" fill="url(#violet)" stroke="url(#metal)" stroke-width="3"/><text x="96" y="102" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="15" fill="#fff">10</text>`,
  'f-runs50': () => `${star(64, 60, 1.45)}<circle cx="96" cy="98" r="18" fill="url(#violet)" stroke="url(#metal)" stroke-width="3"/><text x="96" y="104" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="15" fill="#fff">50</text>${spark(24, 26, 6, '#ffe08a')}`,
  'f-eternal': () => `<path d="M64 64C52 40 18 40 18 64C18 88 52 88 64 64C76 40 110 40 110 64C110 88 76 88 64 64Z" fill="none" stroke="#9fe8ff" stroke-width="10" stroke-linejoin="round" filter="url(#glow)"/>${gem(64, 64, 12)}`,
  'f-rent': () => `${house}${gem(64, 56, 9)}<circle cx="100" cy="94" r="14" fill="#ffd34f" stroke="#8a5a0c" stroke-width="2"/><path d="M100 86V102" stroke="#8a5a0c" stroke-width="3"/>`,
  'f-allbolsas': () => `${Array.from({ length: 9 }, (_, i) => { const x = 34 + (i % 3) * 30, y = 34 + Math.floor(i / 3) * 30, c = ['#46e6ff', '#5cff9d', '#ffd34f', '#bff3ff', '#c07bff', '#ff4f6a', '#a98bff', '#ffb13d', '#ff5fdc'][i]; return `<rect x="${x - 12}" y="${y - 12}" width="24" height="24" rx="6" fill="${c}" stroke="url(#metal)" stroke-width="2.5"/>`; }).join('')}${spark(110, 18, 6, '#ffe08a')}`,
};
