import common from './common.js';
import commonPlus from './commonPlus.js';
import rare from './rare.js';
import rarePlus from './rarePlus.js';
import legendary from './legendary.js';
import legendaryPlus from './legendaryPlus.js';
import third from './third.js';
import fourth from './fourth.js';

/** Todos los talismanes. rarity: 1 común, 2 raro, 3 legendario. */
export const TALISMANS = [...common, ...commonPlus, ...rare, ...rarePlus, ...legendary, ...legendaryPlus, ...third, ...fourth];

export const talismanById = (id) => TALISMANS.find((t) => t.id === id);

export const RARITY_NAMES = { 1: 'Común', 2: 'Raro', 3: 'Legendario' };
