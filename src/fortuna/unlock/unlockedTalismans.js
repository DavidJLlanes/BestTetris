import { TALISMANS } from '../talismans/index.js';
import { getUnlocked } from '../../storage/achievements.js';

/** Talismanes abiertos: los que no piden nada y los que piden un trofeo ya conseguido. */
export function unlockedTalismans(achievements = getUnlocked()) {
  return new Set(TALISMANS.filter((t) => !t.unlock || achievements[t.unlock]).map((t) => t.id));
}
