import { ACHIEVEMENTS } from '../../achievements/registry.js';
import { getUnlocked } from '../../storage/achievements.js';

const ORDER = ['bronze', 'silver', 'gold', 'prism'];

/** El trofeo más cercano que aún falta: el de menor categoría, sin contar los secretos. */
export function nextTrophy() {
  const got = getUnlocked();
  const left = ACHIEVEMENTS.filter((a) => !a.secret && !got[a.id]);
  for (const tier of ORDER) { const a = left.find((x) => x.tier === tier); if (a) return a; }
  return null;
}
