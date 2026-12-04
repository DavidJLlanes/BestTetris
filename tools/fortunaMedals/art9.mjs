import { gem, spark } from './defs.mjs';

/** Señal de cruce: poste y dos tablas apuntando a lados distintos. */
const signpost = `<rect x="60" y="24" width="8" height="84" rx="3" fill="url(#metal)"/><path d="M68 34H100L110 44L100 54H68Z" fill="url(#violet)" stroke="url(#metal)" stroke-width="3" stroke-linejoin="round"/><path d="M60 62H28L18 72L28 82H60Z" fill="#46e6ff" stroke="url(#metal)" stroke-width="3" stroke-linejoin="round"/>`;

/** Ilustraciones de los trofeos de la novena hornada de Fortuna (encrucijadas). */
export const ART9 = {
  'f-event': () => `${signpost}<ellipse cx="64" cy="110" rx="30" ry="6" fill="rgba(0,0,0,.35)"/>`,
  'f-pact': () => `<path d="M36 22H92V100L64 88L36 100Z" fill="#f4ead2" stroke="url(#metal)" stroke-width="4" stroke-linejoin="round"/><path d="M46 40H82M46 52H82M46 64H72" stroke="#8a6a3c" stroke-width="3" stroke-linecap="round"/>${gem(64, 82, 10)}<path d="M90 30L106 14" stroke="#c07bff" stroke-width="6" stroke-linecap="round" filter="url(#glow)"/>`,
  'f-gamble': () => `<rect x="30" y="30" width="56" height="56" rx="12" fill="#fff" stroke="url(#metal)" stroke-width="4" transform="rotate(-12 58 58)"/>${[[46, 46], [70, 46], [58, 58], [46, 70], [70, 70]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#ff4f6a" transform="rotate(-12 58 58)"/>`).join('')}<circle cx="96" cy="92" r="16" fill="#ffd34f" stroke="#8a5a0c" stroke-width="2"/>${spark(104, 22, 7, '#ffe08a')}`,
  'f-events25': () => `${signpost}<circle cx="96" cy="98" r="18" fill="url(#violet)" stroke="url(#metal)" stroke-width="3"/><text x="96" y="104" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="15" fill="#fff">25</text>`,
  'f-eventall': () => `<rect x="20" y="30" width="88" height="68" rx="8" fill="#f4ead2" stroke="url(#metal)" stroke-width="4"/><path d="M30 84C44 60 56 80 66 58S92 48 98 40" fill="none" stroke="#c0392b" stroke-width="4" stroke-dasharray="6 5" stroke-linecap="round"/>${gem(98, 40, 9)}${spark(24, 22, 6, '#ffe08a')}`,
};
