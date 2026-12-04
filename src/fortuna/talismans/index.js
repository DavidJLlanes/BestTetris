import common from './common.js';
import commonPlus from './commonPlus.js';
import rare from './rare.js';
import rarePlus from './rarePlus.js';
import legendary from './legendary.js';
import legendaryPlus from './legendaryPlus.js';
import third from './third.js';
import fourth from './fourth.js';
import { makeFusions } from './fusions.js';

/** Todos los talismanes. rarity: 1 común, 2 raro, 3 legendario. */
const BASE = [...common, ...commonPlus, ...rare, ...rarePlus, ...legendary, ...legendaryPlus, ...third, ...fourth];

/** Todos los talismanes, con las fusiones al final (rareza 4: no salen en la tienda). */
export const TALISMANS = [...BASE, ...makeFusions(BASE)];

export const talismanById = (id) => TALISMANS.find((t) => t.id === id);

export const RARITY_NAMES = { 1: 'Común', 2: 'Raro', 3: 'Legendario', 4: 'Fusión' };
