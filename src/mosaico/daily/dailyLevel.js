import { dailyKey } from '../../fortuna/daily/dailyKey.js';
import { hashSeed } from '../../fortuna/daily/dailySetup.js';
import { LEVEL_TUNING } from '../config/levelTuning.js';
import { LEVEL_COUNT } from '../config/barrios.js';
import { makeLevel } from '../levels/makeLevel.js';
import { nextLevel } from '../progress/nextLevel.js';
import { getMosaico, saveMosaico } from '../store/mosaicoStore.js';

const cache = new Map();

/**
 * Reto del día: un nivel nuevo cada día, del tipo de uno de los niveles que ya conoces (hasta 15
 * por delante de donde vas), con su propio tablero y piezas. El nivel elegido se fija al abrirlo
 * por primera vez ese día, para que no cambie aunque avances.
 */
export function dailyLevel(key = dailyKey()) {
  if (cache.has(key)) return cache.get(key);
  const d = getMosaico(), h = hashSeed(`mosaico-${key}`);
  if (!d.dailyPick || d.dailyPick.key !== key) {
    const range = Math.min(LEVEL_COUNT, Math.max(20, nextLevel() + 15));
    d.dailyPick = { key, n: 1 + (h % range) };
    saveMosaico();
  }
  const n = d.dailyPick.n, [pieces, ease, scale] = LEVEL_TUNING[n - 1] || [];
  const L = makeLevel(n, ease || 0, scale || 1, h);
  const level = { ...L, pieces: Math.ceil((pieces || L.pieces) * 1.1), seed: h, daily: key, boss: false, intro: null };
  cache.set(key, level);
  return level;
}
