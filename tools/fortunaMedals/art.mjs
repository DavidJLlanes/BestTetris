import { gem, spark } from './defs.mjs';
import { ART3 } from './art3.mjs';
import { ART4 } from './art4.mjs';
import { ART5 } from './art5.mjs';
import { ART6 } from './art6.mjs';
import { ART7 } from './art7.mjs';
import { ART8 } from './art8.mjs';
import { ART9 } from './art9.mjs';
import { ART10 } from './art10.mjs';
import { ART11 } from './art11.mjs';
import { ART12 } from './art12.mjs';
import { ARTM } from './artMosaico.mjs';

/** Piedra rúnica con su runa encendida. */
const runeStone = (x, y, s, glyph = 'M-5 -9V9M-5 -9L5 -3L-5 2L6 9') => `<g transform="translate(${x} ${y}) scale(${s})">
  <path d="M-16 -20Q-4 -27 12 -21Q20 -10 18 8Q14 22 -2 24Q-17 22 -20 8Q-22 -8 -16 -20Z" fill="url(#stone)" stroke="url(#metal)" stroke-width="2.4"/>
  <path d="M-12 -16Q-2 -21 9 -17" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1.5"/>
  <path d="${glyph}" fill="none" stroke="#ffe08a" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" filter="url(#glow)"/></g>`;

/** Doble flecha dorada (saltar). */
const chevrons = (x, y, s, n = 2) => `<g transform="translate(${x} ${y}) scale(${s})">${Array.from({ length: n }, (_, i) => `<path d="M${-14 + i * 14 - (n - 2) * 7} -18L${2 + i * 14 - (n - 2) * 7} 0L${-14 + i * 14 - (n - 2) * 7} 18" fill="none" stroke="url(#metal)" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}</g>`;

/** Ilustración de cada trofeo nuevo de Fortuna (fondo transparente, 128×128). */
export const ART = {
  'f-runa': () => `${runeStone(64, 62, 1.6)}${spark(92, 40, 5, '#ffe08a')}`,
  'f-runas6': () => `<circle cx="64" cy="64" r="16" fill="url(#violet)" filter="url(#glow)"/>${Array.from({ length: 6 }, (_, i) => { const a = i * Math.PI / 3 - Math.PI / 2; return runeStone(64 + Math.cos(a) * 38, 64 + Math.sin(a) * 38, .62); }).join('')}`,
  'f-pack': () => `<g transform="rotate(-8 64 66)">
    <rect x="40" y="26" width="40" height="52" rx="5" fill="url(#paper)" stroke="url(#metal)" stroke-width="2" transform="rotate(-14 60 52)"/>
    <rect x="50" y="24" width="40" height="52" rx="5" fill="url(#violet)" stroke="url(#metal)" stroke-width="2" transform="rotate(10 70 50)"/>
    <path d="M24 52H104V100Q104 106 98 106H30Q24 106 24 100Z" fill="url(#stone)" stroke="url(#metal)" stroke-width="3"/>
    <path d="M24 52L64 82L104 52" fill="none" stroke="url(#metal)" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="64" cy="82" r="9" fill="url(#metal)" stroke="#5a2b0b" stroke-width="1"/>${gem(64, 82, 5)}</g>`,
  'f-skip': () => `<circle cx="64" cy="64" r="34" fill="url(#violet)" stroke="url(#metal)" stroke-width="4"/>${chevrons(66, 64, 1.25)}`,
  'f-skip3': () => `<path d="M14 64H40M10 50H34M10 78H34" stroke="#c77dff" stroke-width="4" stroke-linecap="round" opacity=".6"/>${chevrons(70, 64, 1.35, 3)}`,
  'f-steady': () => `<g transform="translate(64 70)">
    <path d="M-26 34Q-34 8 -30 -8Q-29 -14 -24 -13Q-20 -12 -20 -6V-28Q-20 -34 -14 -34Q-9 -34 -9 -28V-36Q-9 -42 -3 -42Q3 -42 3 -36V-30Q3 -36 9 -36Q15 -36 15 -30V-20Q15 -26 21 -26Q27 -26 27 -20V10Q27 30 14 38H-16Z" fill="url(#metalV)" stroke="#3a2470" stroke-width="2" stroke-linejoin="round"/>
    ${gem(1, 4, 11)}</g>`,
  ...ART3,
  ...ART4,
  ...ART5,
  ...ART6,
  ...ART7,
  ...ART8,
  ...ART9,
  ...ART10,
  ...ART11,
  ...ART12,
  ...ARTM,
};
