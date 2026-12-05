import { ACHIEVEMENTS } from '../../achievements/registry.js';
import { getUnlocked } from '../../storage/achievements.js';
import { trophyProgress } from '../trophyProgress.js';

const ORDER = ['bronze', 'silver', 'gold', 'prism'];

/** Prioriza el progreso acumulado más cercano; si no existe, muestra un objetivo accesible. */
export function nextTrophy() {
  const got = getUnlocked();
  const left = ACHIEVEMENTS.filter((a) => !a.secret && !got[a.id]);
  const close = left.map((a) => ({ a, p: trophyProgress(a) })).filter(({ p }) => p && p.have < p.need)
    .sort((x, y) => (y.p.have / y.p.need) - (x.p.have / x.p.need) || ORDER.indexOf(x.a.tier) - ORDER.indexOf(y.a.tier));
  if (close.length) return close[0].a;
  for (const tier of ORDER) { const a = left.find((x) => x.tier === tier); if (a) return a; }
  return null;
}
