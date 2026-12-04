import { gem, spark } from './defs.mjs';

/** Sol de la Fortuna del día con rayos. */
const sun = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${Array.from({ length: 12 }, (_, i) => `<rect x="-3" y="-38" width="6" height="14" rx="3" fill="url(#metal)" transform="rotate(${i * 30})"/>`).join('')}<circle r="20" fill="#ffd34f" stroke="url(#metal)" stroke-width="4"/>${gem(0, 0, 8)}</g>`;

/** Ilustraciones de los trofeos de la octava hornada de Fortuna. */
export const ART8 = {
  'f-daily': () => `${sun(64, 64, 1.25)}`,
  'f-daily7': () => `${sun(64, 56, 1.05)}${Array.from({ length: 7 }, (_, i) => `<circle cx="${28 + i * 12}" cy="106" r="5" fill="#5cff9d" stroke="url(#metal)" stroke-width="1.5"/>`).join('')}`,
  'f-dailywin': () => `${sun(64, 60, 1.3)}<path d="M40 102L52 92L64 104L76 92L88 102" fill="none" stroke="#ffe08a" stroke-width="6" stroke-linejoin="round" filter="url(#glow)"/>${spark(22, 24, 7, '#ffe08a')}${spark(106, 26, 6, '#fff')}`,
  'f-seed': () => `<rect x="38" y="22" width="12" height="84" rx="4" fill="url(#metal)" transform="rotate(-35 64 64)"/><rect x="78" y="22" width="12" height="84" rx="4" fill="url(#metal)" transform="rotate(35 64 64)"/>${gem(64, 64, 13)}`,
  'f-share': () => `<circle cx="36" cy="64" r="14" fill="url(#violet)" stroke="url(#metal)" stroke-width="3"/><circle cx="92" cy="34" r="14" fill="#46e6ff" stroke="url(#metal)" stroke-width="3"/><circle cx="92" cy="94" r="14" fill="#ff5fdc" stroke="url(#metal)" stroke-width="3"/><path d="M48 58L80 40M48 70L80 88" stroke="#ffe08a" stroke-width="5" stroke-linecap="round"/>`,
};
