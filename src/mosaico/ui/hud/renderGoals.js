import { $ } from '../../../util/dom.js';
import { goalProgress } from '../../core/goals/goalProgress.js';
import { STAR_LEFT } from '../../core/level/starsFor.js';
import { hudCache } from './hudCache.js';

/** Objetivos del nivel (cifra y barra) y piezas que quedan, con las estrellas que aún se pueden ganar. */
export function renderGoals(game) {
  const key = game.goals.map((g) => goalProgress(game, g).have).join('|');
  if (key !== hudCache.goals) {
    hudCache.goals = key;
    game.goals.forEach((g, i) => {
      const p = goalProgress(game, g), row = $('mz-goal').children[i];
      if (!row) return;
      row.querySelector('.have').textContent = p.have.toLocaleString('es-ES');
      row.style.setProperty('--k', p.have / p.need);
      row.classList.toggle('done', p.done);
    });
  }
  if (game.piecesLeft !== hudCache.pieces) {
    hudCache.pieces = game.piecesLeft;
    const el = $('mz-pieces');
    el.textContent = game.piecesLeft;
    el.classList.toggle('low', game.piecesLeft <= 3);
    const left = game.piecesLeft / game.budget;
    [...$('mz-pstars').children].forEach((s, i) => s.classList.toggle('on', i === 0 || left >= STAR_LEFT[i - 1]));
  }
}
