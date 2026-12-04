import { LEVEL_COUNT, BARRIOS } from '../../config/barrios.js';
import { VENUES } from '../../config/venues.js';
import { BOOSTERS } from '../../config/boosters.js';
import { ALBUM_SIZE } from '../../config/album.js';
import { cleanCount } from './cleanCount.js';
import { cleanTable } from './cleanTable.js';

const DAY = /^\d{4}-\d{2}-\d{2}$/, MONTH = /^\d{4}-\d{2}$/;
const levelKey = (k) => /^\d+$/.test(k) && +k >= 1 && +k <= LEVEL_COUNT;
const boostKey = (k) => BOOSTERS.some((b) => b.id === k);
const COUNTERS = ['earned', 'spent', 'dailyStreak', 'dailyBestStreak', 'dailyWins', 'tutorial'];

/** Locales encendidos: { barrio: { local: 1 } } con barrios y locales que existen. */
function cleanVenues(v) {
  const out = {};
  if (!v || typeof v !== 'object') return out;
  for (const [b, row] of Object.entries(v)) {
    if (!/^\d+$/.test(b) || +b >= BARRIOS.length) continue;
    const lit = cleanTable(row, (k) => /^\d+$/.test(k) && +k < VENUES.length, 1);
    if (Object.keys(lit).length) out[b] = lit;
  }
  return out;
}

/** Nivel del reto del día fijado: { key: 'AAAA-MM-DD', n } o nada. */
const cleanPick = (p) => (p && typeof p === 'object' && typeof p.key === 'string' && DAY.test(p.key) && levelKey(String(p.n)) ? { key: p.key, n: +p.n } : undefined);

/**
 * Progreso de Mosaico con la forma que esperan las pantallas y las cuentas. Lo que llega de una copia
 * importada o de la cuenta puede venir de otra versión o tocado a mano: textos donde van números,
 * niveles que no existen, más de 3 estrellas… Todo eso se descarta o se recorta.
 */
export function cleanMosaico(raw) {
  const d = raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {};
  const out = {
    best: { free: cleanCount((d.best || {}).free) },
    stats: cleanTable(d.stats, () => true),
    levels: cleanTable(d.levels, levelKey, 3),
    levelBest: cleanTable(d.levelBest, levelKey),
    got: cleanTable(d.got, boostKey),
    used: cleanTable(d.used, boostKey),
    gifted: cleanTable(d.gifted, boostKey, 1),
    venues: cleanVenues(d.venues),
    album: cleanTable(d.album, (k) => MONTH.test(k), ALBUM_SIZE),
    albumDone: cleanTable(d.albumDone, (k) => MONTH.test(k), 1),
  };
  for (const k of COUNTERS) if (d[k] !== undefined) out[k] = cleanCount(d[k]);
  if (typeof d.dailyLast === 'string' && DAY.test(d.dailyLast)) out.dailyLast = d.dailyLast;
  const pick = cleanPick(d.dailyPick);
  if (pick) out.dailyPick = pick;
  return out;
}
