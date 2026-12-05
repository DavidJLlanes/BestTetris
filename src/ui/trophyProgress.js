import { getProfile } from '../storage/profile.js';
import { getJourney } from '../journey/progress/journeyStore.js';
import { totalStars } from '../journey/progress/stars.js';
import { getMosaico } from '../mosaico/store/mosaicoStore.js';
import { levelFromXp } from '../progress/levels.js';
import { streak } from '../progress/streak.js';
import { loadDays } from '../storage/days.js';

/** Progreso verificable de metas acumulativas. Las pruebas de una sola partida no se estiman. */
export function trophyProgress(a) {
  const p = getProfile();
  const match = /^(games|pieces|lvl|streak)-(\d+)$/.exec(a.id);
  if (match) {
    const have = { games: p.games, pieces: p.pieces, lvl: levelFromXp(p.xp).level, streak: streak(loadDays()).current }[match[1]] || 0;
    return { have: Math.min(have, +match[2]), need: +match[2] };
  }
  const hours = /^time-(1|10)h$/.exec(a.id);
  if (hours) return { have: Math.min(Math.floor(p.playTime / 60), +hours[1] * 60), need: +hours[1] * 60, unit: ' min' };
  const stars = /^j-stars-(\d+)$/.exec(a.id);
  if (stars) return { have: Math.min(totalStars(getJourney()), +stars[1]), need: +stars[1] };
  const mz = getMosaico();
  const mzStars = /^m-stars(\d+)$/.exec(a.id);
  if (mzStars) return { have: Math.min(Object.values(mz.levels || {}).reduce((n, v) => n + (Number(v) || 0), 0), +mzStars[1]), need: +mzStars[1] };
  const mzLevel = /^m-level(\d+)$/.exec(a.id);
  if (mzLevel) return { have: Math.min(Math.max(0, ...Object.keys(mz.levels || {}).filter((id) => mz.levels[id] > 0).map(Number)), +mzLevel[1]), need: +mzLevel[1] };
  return null;
}
