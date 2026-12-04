import { gem, spark } from './defs.mjs';

/** Pergamino del contrato con su sello. */
const scroll = `<path d="M30 26H90Q100 26 100 36V96Q100 104 92 104H38Q28 104 28 94V36Q28 26 30 26Z" fill="#f4ead2" stroke="url(#metal)" stroke-width="4"/><path d="M40 44H88M40 56H88M40 68H74" stroke="#8a6a3c" stroke-width="3" stroke-linecap="round"/>`;
const seal = (x, y, r, fill = '#ff4f6a') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="#7a1020" stroke-width="2"/><path d="M${x - r / 2} ${y}L${x - r / 6} ${y + r / 3}L${x + r / 2} ${y - r / 3}" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`;

/** Ilustraciones de los trofeos de la duodécima hornada de Fortuna (contratos). */
export const ART12 = {
  'f-contract': () => `${scroll}${seal(86, 90, 14)}`,
  'f-contract3': () => `${scroll}${seal(48, 92, 10)}${seal(70, 92, 10)}${seal(92, 92, 10)}`,
  'f-contract9': () => `${scroll}${seal(86, 90, 16, '#ffd34f')}${spark(108, 20, 7, '#ffe08a')}${spark(20, 22, 5, '#fff')}`,
  'f-contract25': () => `${scroll}<circle cx="92" cy="92" r="18" fill="url(#violet)" stroke="url(#metal)" stroke-width="3"/><text x="92" y="98" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="15" fill="#fff">25</text>`,
  'f-contractall': () => `${scroll}${gem(64, 86, 12)}${seal(30, 30, 9, '#46e6ff')}${seal(98, 30, 9, '#5cff9d')}`,
};
