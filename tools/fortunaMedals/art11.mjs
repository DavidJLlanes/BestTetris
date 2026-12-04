import { gem, spark } from './defs.mjs';

/** Estrella de cinco puntas. */
const star5 = (x, y, r, fill = '#ffd34f') => `<path d="${Array.from({ length: 10 }, (_, i) => { const a = i * Math.PI / 5 - Math.PI / 2, d = i % 2 ? r * 0.45 : r; return `${i ? 'L' : 'M'}${(x + Math.cos(a) * d).toFixed(1)} ${(y + Math.sin(a) * d).toFixed(1)}`; }).join('')}Z" fill="${fill}" stroke="#8a5a0c" stroke-width="2" stroke-linejoin="round"/>`;

/** Ilustraciones de los trofeos de la undécima hornada de Fortuna (maestría). */
export const ART11 = {
  'f-master1': () => `${star5(64, 64, 34)}${gem(64, 66, 8)}`,
  'f-master10': () => `${star5(40, 48, 20)}${star5(88, 48, 20)}${star5(64, 88, 22)}`,
  'f-master3': () => `${star5(30, 74, 18)}${star5(64, 56, 26)}${star5(98, 74, 18)}<rect x="28" y="96" width="72" height="10" rx="4" fill="url(#metal)"/>`,
  'f-stars30': () => `<circle cx="64" cy="64" r="40" fill="#1d0f45" stroke="url(#metal)" stroke-width="4"/>${[[48, 44, 9], [80, 46, 7], [64, 70, 11], [42, 82, 6], [88, 80, 8]].map(([x, y, r]) => star5(x, y, r)).join('')}${spark(108, 18, 6, '#fff')}`,
  'f-master5x3': () => `${[0, 1, 2, 3, 4].map((i) => { const a = i * 2 * Math.PI / 5 - Math.PI / 2; return star5(64 + Math.cos(a) * 34, 64 + Math.sin(a) * 34, 15); }).join('')}${gem(64, 64, 14)}`,
};
