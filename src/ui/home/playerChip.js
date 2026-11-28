import { $ } from '../../util/dom.js';
import { getProfile } from '../../storage/profile.js';
import { levelFromXp } from '../../progress/levels.js';
import { RANKS, rankFor } from '../../progress/ranks.js';
import { streak } from '../../progress/streak.js';
import { loadDays } from '../../storage/days.js';
import { formatNumber } from '../../util/formatNumber.js';

/**
 * Ficha viva del jugador en la barra superior: anillo de nivel que se llena con la experiencia,
 * racha de días seguidos y, si hay sitio, lo que falta para el siguiente nivel o rango.
 */
export function refreshPlayerChip() {
  const { level, frac, need, into } = levelFromXp(getProfile().xp);
  $('badge-ring').style.setProperty('--lv', frac.toFixed(3));
  const s = streak(loadDays());
  const chip = $('badge-streak');
  chip.hidden = s.current < 1;
  chip.querySelector('b').textContent = s.current;
  chip.classList.toggle('cold', !s.playedToday);
  chip.title = s.playedToday ? `${s.current} días seguidos jugando` : 'Juega hoy para no perder la racha';
  const nextRank = RANKS.find((r) => r.min > level);
  const toLevel = formatNumber(need - into);
  $('badge-next').textContent = nextRank && nextRank.min === level + 1
    ? `${toLevel} XP para ser ${nextRank.name}` : `${toLevel} XP para el nivel ${level + 1}`;
  $('badge-next').style.setProperty('--next', (nextRank || rankFor(level)).color);
}
