import { gem, spark } from './defs.mjs';

/** Runa arcana: piedra con borde de colores y un ojo de luz. */
const arcane = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">
  <path d="M0 -30L26 -10L18 24L-18 24L-26 -10Z" fill="url(#stone)" stroke="url(#arc)" stroke-width="4" stroke-linejoin="round"/>
  <path d="M-12 2Q0 -12 12 2Q0 16 -12 2Z" fill="none" stroke="#ffe08a" stroke-width="2.6" filter="url(#glow)"/><circle cy="2" r="4" fill="#ffe08a"/></g>`;
const ARC = '<defs><linearGradient id="arc" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ff8bf0"/><stop offset=".5" stop-color="#a98bff"/><stop offset="1" stop-color="#46e6ff"/></linearGradient></defs>';

/** Coloso: casco con cuernos. */
const giant = (x, y, s, fill = 'url(#metalV)') => `<g transform="translate(${x} ${y}) scale(${s})">
  <path d="M-30 -18Q-40 -34 -30 -44Q-26 -30 -18 -26M30 -18Q40 -34 30 -44Q26 -30 18 -26" fill="none" stroke="url(#metal)" stroke-width="6" stroke-linecap="round"/>
  <path d="M-24 30V-8Q-24 -34 0 -34Q24 -34 24 -8V30Q12 36 0 36Q-12 36 -24 30Z" fill="${fill}" stroke="#3a2470" stroke-width="2"/>
  <path d="M-16 -2H16V6H4V24H-4V6H-16Z" fill="#2a0b5c"/></g>`;

/** Ilustraciones de los trofeos de la sexta hornada de Fortuna. */
export const ART6 = {
  'f-arcane': () => `${ARC}${arcane(64, 66, 1.35)}${spark(98, 32, 6, '#ff8bf0')}`,
  'f-arcane5': () => `${ARC}${[0, 1, 2, 3, 4].map((i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / 5; return arcane(64 + Math.cos(a) * 36, 66 + Math.sin(a) * 36, .55); }).join('')}<circle cx="64" cy="66" r="12" fill="url(#violet)" filter="url(#glow)"/>`,
  'f-soul': () => `<path d="M64 24Q90 40 84 70Q78 96 64 104Q50 96 44 70Q38 40 64 24Z" fill="url(#violet)" stroke="url(#metal)" stroke-width="4" opacity=".9"/>
    <path d="M44 64L52 50L64 60L76 50L84 64L80 78H48Z" fill="url(#metal)" stroke="#5a3108" stroke-width="1.5"/>${gem(64, 70, 6)}${spark(92, 28, 6, '#ffe08a')}`,
  'f-grand': () => `${giant(64, 70, 1.25)}${spark(28, 28, 6, '#ffe08a')}`,
  'f-grand5': () => `${['#ff5c2a', '#46e6ff', '#9a5cff', '#ffd34f', '#c9c3ff'].map((c, i) => giant(20 + i * 22, 74 - (i === 2 ? 10 : i % 2 ? 4 : 0), .52, c)).join('')}${spark(64, 20, 7, '#ffe08a')}`,
};
