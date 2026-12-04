import { bolsaById } from '../config/bolsas.js';
import { desafioById } from '../config/desafios.js';

/** Bolsa con la que empezó la partida (la de su desafío, si tiene una propia). */
const startBolsa = (run) => (run.challenge && (desafioById(run.challenge) || {}).bolsa) || bolsaById(run.bolsaId);

/** Piezas con las que empezó la bolsa de la partida. */
export const startSize = (run) => Object.values(startBolsa(run).counts).reduce((a, n) => a + n, 0);

/** Piezas mejoradas que ya traía la bolsa (el desafío Ciudad de neón las trae todas). */
export const startMods = (run) => (run.challenge === 'neon' ? Infinity : (startBolsa(run).mods || []).length);
