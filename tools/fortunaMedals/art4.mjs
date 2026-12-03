import { gem, spark } from './defs.mjs';

/** Medallón de talismán con gema (para los de colección). */
const charm = (x, y, s, fill = 'url(#violet)') => `<g transform="translate(${x} ${y}) scale(${s})"><circle r="20" fill="url(#stone)" stroke="url(#metal)" stroke-width="3.5"/>${gem(0, 0, 11, fill)}</g>`;

/** Torre de guardián pequeña. */
const tower = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-14 22V-8H-18V-22H-11V-16H-4V-22H4V-16H11V-22H18V-8H14V22Z" fill="url(#metalV)" stroke="#3a2470" stroke-width="2" stroke-linejoin="round"/><path d="M-4 22V8Q0 2 4 8V22" fill="#2a0b5c"/></g>`;

/** Triángulo de aviso con el número de riesgo. */
const warn = (n) => `<path d="M64 16L114 104H14Z" fill="url(#violet)" stroke="url(#metal)" stroke-width="6" stroke-linejoin="round"/>
  <text x="64" y="94" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="46" fill="url(#metal)" stroke="#3a1e7a" stroke-width="2">${n}</text>`;

/** Ilustraciones de los trofeos de la cuarta hornada de Fortuna. */
export const ART4 = {
  'f-coll25': () => `${charm(42, 46, .9, '#ff5c7a')}${charm(86, 46, .9, '#46e6ff')}${charm(42, 88, .9, '#5cff9d')}${charm(86, 88, .9)}`,
  'f-collall': () => `${Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return charm(64 + Math.cos(a) * 40, 64 + Math.sin(a) * 40, .52); }).join('')}<circle cx="64" cy="64" r="20" fill="url(#metal)"/>${gem(64, 64, 13)}`,
  'f-guards': () => `${tower(34, 70, 1.05)}${tower(94, 70, 1.05)}${tower(64, 62, 1.45)}<path d="M20 104H108" stroke="url(#metal)" stroke-width="6" stroke-linecap="round"/>`,
  'f-win-r8': () => `${warn(8)}${spark(64, 10, 6, '#ffe08a')}`,
  'f-10m': () => `<circle cx="64" cy="64" r="40" fill="url(#violet)" stroke="url(#metal)" stroke-width="6"/>
    <text x="64" y="80" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="40" fill="url(#metal)" stroke="#3a1e7a" stroke-width="2">10M</text>
    ${[0, 1, 2, 3, 4, 5].map((i) => { const a = i * Math.PI / 3; return gem(64 + Math.cos(a) * 52, 64 + Math.sin(a) * 52, 6); }).join('')}`,
  'f-sala15': () => `<path d="M64 64C52 40 18 40 18 64C18 88 52 88 64 64C76 40 110 40 110 64C110 88 76 88 64 64Z" fill="none" stroke="url(#metal)" stroke-width="12" stroke-linejoin="round"/>
    <path d="M64 64C52 40 18 40 18 64C18 88 52 88 64 64C76 40 110 40 110 64C110 88 76 88 64 64Z" fill="none" stroke="#c77dff" stroke-width="4" filter="url(#glow)"/>
    <circle cx="64" cy="100" r="15" fill="url(#stone)" stroke="url(#metal)" stroke-width="3"/><text x="64" y="106" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="16" fill="#ffe08a">15</text>`,
};
