import { emit } from '../app/bus.js';
import { getProfile, saveProfile } from '../storage/profile.js';
import { levelFromXp } from './levels.js';
import { rankFor } from './ranks.js';
import { seasonKey } from './seasonPass.js';

/** Suma experiencia (al total y a la temporada del mes) y avisa si sube de nivel o de rango. */
export function grantXp(xp, reason) {
  if (!xp) return;
  const p = getProfile();
  const before = levelFromXp(p.xp).level;
  p.xp += xp;
  const key = seasonKey();
  p.seasonXp[key] = (p.seasonXp[key] || 0) + xp;
  const after = levelFromXp(p.xp).level;
  saveProfile();
  emit('xp', { gained: xp, reason, before, after, total: p.xp });
  if (after > before) emit('levelUp:player', { level: after, rank: rankFor(after), rankUp: rankFor(after) !== rankFor(before) });
}
