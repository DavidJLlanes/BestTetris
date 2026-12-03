import { ACHIEVEMENTS } from '../../achievements/registry.js';

/** Nombre del trofeo con ese id (para decir qué abre cada cosa). */
export const trophyName = (id) => { const a = ACHIEVEMENTS.find((x) => x.id === id); return a ? a.name : id; };
