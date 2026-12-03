import common from './common.js';
import rare from './rare.js';
import legendary from './legendary.js';

/** Todos los talismanes. rarity: 1 común, 2 raro, 3 legendario. */
export const TALISMANS = [...common, ...rare, ...legendary];

export const talismanById = (id) => TALISMANS.find((t) => t.id === id);

export const RARITY_NAMES = { 1: 'Común', 2: 'Raro', 3: 'Legendario' };
