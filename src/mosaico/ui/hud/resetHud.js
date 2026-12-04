import { $ } from '../../../util/dom.js';
import { GOAL_KINDS } from '../../core/goals/goalKinds.js';
import { STAR_LEFT } from '../../core/level/starsFor.js';
import { hudCache } from './hudCache.js';
import { COLORS } from '../../../config/colors.js';

/** Prepara el marcador para una partida: en un nivel, una fila por objetivo y las marcas de estrellas en las piezas. */
export function resetHud(mz) {
  Object.keys(hudCache).forEach((k) => { hudCache[k] = -1; });
  const goals = mz.game.goals;
  $('mz-goal').innerHTML = goals.map((g, i) => `<div class="mz-goalrow" data-g="${i}"><small>${g.color ? `<i class="ml-swatch" style="--c:${COLORS[g.color][0]}"></i>` : ''}${GOAL_KINDS[g.kind].label(g)}</small><b><span class="have">0</span><i>/${g.need.toLocaleString('es-ES')}</i></b><span class="mz-gbar"><em></em></span></div>`).join('');
  $('mz-hud').classList.toggle('goal-score', goals.some((g) => g.kind === 'score')); // los puntos ya salen en el objetivo
  $('mz-pstars').innerHTML = mz.game.budget ? [0, ...STAR_LEFT].map(() => '<i></i>').join('') : '';
}
