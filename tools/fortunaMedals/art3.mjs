import { gem, spark } from './defs.mjs';

/** Lacre redondo con su marca en relieve. */
const seal = (x, y, s, fill) => `<g transform="translate(${x} ${y}) scale(${s})">
  <path d="M0 -24Q8 -26 12 -20Q20 -20 21 -12Q27 -6 24 2Q27 10 20 15Q19 23 10 23Q4 28 -3 24Q-12 27 -16 20Q-24 18 -23 9Q-28 2 -23 -6Q-24 -15 -16 -18Q-10 -26 0 -24Z" fill="${fill}" stroke="url(#metal)" stroke-width="2.4"/>
  <circle r="12" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="2"/>
  <path d="M-6 -4L0 -10L6 -4L0 8Z" fill="#fff" fill-opacity=".85"/></g>`;

/** Cofre-relicario con tapa abovedada. */
const chest = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">
  <path d="M-30 -4Q-30 -28 0 -28Q30 -28 30 -4Z" fill="url(#violet)" stroke="url(#metal)" stroke-width="3"/>
  <rect x="-32" y="-6" width="64" height="36" rx="4" fill="url(#stone)" stroke="url(#metal)" stroke-width="3"/>
  <path d="M-32 6H32M0 -28V30" stroke="url(#metal)" stroke-width="3"/>
  <rect x="-7" y="-2" width="14" height="14" rx="3" fill="url(#metal)" stroke="#5a2b0b" stroke-width="1"/></g>`;

/** Talismán (medallón con gema) para los trofeos de copia y repetición. */
const charm = (x, y, s, o = 1) => `<g transform="translate(${x} ${y}) scale(${s})" opacity="${o}"><circle r="20" fill="url(#stone)" stroke="url(#metal)" stroke-width="3.5"/>${gem(0, 0, 11)}</g>`;

/** Ilustraciones de los trofeos de la tercera hornada de Fortuna. */
export const ART3 = {
  'f-relic': () => `${chest(64, 70, 1.15)}${spark(64, 24, 7, '#ffe08a')}`,
  'f-relic4': () => `${chest(64, 74, 1.2)}${[[34, 30], [94, 30], [24, 62], [104, 62]].map(([x, y]) => gem(x, y, 8)).join('')}`,
  'f-seal': () => `${seal(64, 64, 1.55, '#e0304a')}`,
  'f-seal4': () => `${seal(40, 42, .85, '#e0304a')}${seal(88, 42, .85, '#e8b020')}${seal(40, 88, .85, '#3f7fe0')}${seal(88, 88, .85, '#9a4fe0')}`,
  'f-copy': () => `${charm(50, 64, 1.15, .55)}<path d="M64 26V102" stroke="#fff" stroke-opacity=".7" stroke-width="2" stroke-dasharray="4 4"/>${charm(78, 64, 1.15)}`,
  'f-again': () => `<path d="M64 22A42 42 0 1 1 25 48" fill="none" stroke="url(#metal)" stroke-width="7" stroke-linecap="round"/><path d="M14 40L25 50L36 38" fill="none" stroke="url(#metal)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>${charm(64, 64, 1.1)}`,
  'f-broken': () => `<g transform="translate(64 66)"><path d="M-24 -36H-2L-6 -12L4 -6L-4 16H-12Q-24 16 -26 -6Z" fill="#bff3ff" fill-opacity=".55" stroke="url(#metal)" stroke-width="3" stroke-linejoin="round" transform="rotate(-10) translate(-4 0)"/>
    <path d="M24 -36H2L-2 -12L8 -6L0 16H12Q24 16 26 -6Z" fill="#bff3ff" fill-opacity=".55" stroke="url(#metal)" stroke-width="3" stroke-linejoin="round" transform="rotate(10) translate(4 0)"/>
    <path d="M0 18V36M-14 38H14" stroke="url(#metal)" stroke-width="5" stroke-linecap="round"/></g>${spark(30, 40, 4, '#bff3ff')}${spark(98, 52, 3, '#bff3ff')}`,
};
