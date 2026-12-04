import { $ } from '../../util/dom.js';
import { formatNumber } from '../../util/formatNumber.js';
import { SCORE } from '../config/scoring.js';

const last = { score: -1, lines: -1, best: -1, combo: -1, idle: -1 };

function bump(el) { el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); }

/** Marcador de Mosaico: puntos (con un salto al subir), récord, líneas y el combo con sus vidas. */
export function renderHud(game, best) {
  if (!game) { last.score = -1; return; }
  if (game.score !== last.score) { $('mz-score').textContent = formatNumber(game.score); if (last.score >= 0) bump($('mz-score')); last.score = game.score; }
  const b = Math.max(best, game.score);
  if (b !== last.best) { $('mz-best').textContent = formatNumber(b); last.best = b; }
  if (game.lines !== last.lines) { $('mz-lines').textContent = game.lines; last.lines = game.lines; }
  if (game.combo !== last.combo || game.idle !== last.idle) {
    const el = $('mz-combo');
    el.classList.toggle('on', game.combo >= 1);
    $('mz-combo-n').textContent = game.combo >= 1 ? `Combo ×${game.combo}` : 'Combo';
    [...$('mz-pips').children].forEach((p, i) => p.classList.toggle('lost', game.combo < 1 || i >= SCORE.comboGrace - game.idle));
    if (game.combo > last.combo && game.combo >= 2) bump(el);
    last.combo = game.combo; last.idle = game.idle;
  }
}
