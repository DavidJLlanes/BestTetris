import { gem, spark } from './defs.mjs';

/** Dos gemas que se juntan en un crisol. */
const crucible = `<path d="M30 60H98L90 100Q64 112 38 100Z" fill="url(#stone)" stroke="url(#metal)" stroke-width="5" stroke-linejoin="round"/><ellipse cx="64" cy="60" rx="34" ry="8" fill="#ffb13d" filter="url(#glow)"/>`;

/** Ilustraciones de los trofeos de la décima hornada de Fortuna (fusiones). */
export const ART10 = {
  'f-fuse': () => `${crucible}${gem(46, 36, 10)}${gem(82, 36, 10)}<path d="M54 44L62 54M74 44L66 54" stroke="#ffe08a" stroke-width="4" stroke-linecap="round"/>`,
  'f-fuse2': () => `${crucible}${gem(42, 34, 9)}${gem(64, 26, 9)}${gem(86, 34, 9)}${spark(106, 18, 6, '#ffe08a')}`,
  'f-fuse5': () => `<path d="M52 18H76V44L100 96Q102 106 92 106H36Q26 106 28 96L52 44Z" fill="rgba(159,232,255,.25)" stroke="url(#metal)" stroke-width="5" stroke-linejoin="round"/><path d="M38 80H90L98 98Q98 102 92 102H36Q30 102 30 98Z" fill="#c07bff" filter="url(#glow)"/>${gem(64, 88, 9)}`,
  'f-fuseall': () => `${gem(64, 64, 34)}${spark(26, 26, 8, '#ffe08a')}${spark(104, 30, 7, '#fff')}${spark(100, 102, 6, '#ffe08a')}`,
  'f-fusewin': () => `${crucible}<path d="M64 10L72 30L94 30L76 42L82 62L64 50L46 62L52 42L34 30L56 30Z" fill="#ffd34f" stroke="#8a5a0c" stroke-width="2" stroke-linejoin="round"/>`,
};
