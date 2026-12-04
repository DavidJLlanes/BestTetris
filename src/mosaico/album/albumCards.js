import { ALBUM_SIZE, MOTIFS } from '../config/album.js';
import { seededRandom } from '../../util/seededRandom.js';
import { hashSeed } from '../../fortuna/daily/dailySetup.js';

/**
 * Los cromos del álbum de un mes, en el orden en que salen: { name, path, hue }.
 * El mes decide qué motivos tocan, su orden y el color de cada uno.
 */
export function albumCards(key) {
  const r = seededRandom(hashSeed(`mosaico-album-${key}`));
  const pool = MOTIFS.map((m, i) => [m, r(), i]).sort((a, b) => a[1] - b[1]).slice(0, ALBUM_SIZE);
  const base = Math.floor(r() * 360);
  return pool.map(([[name, path]], k) => ({ name, path, hue: (base + k * 37) % 360 }));
}
