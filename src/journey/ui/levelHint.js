import { $ } from '../../util/dom.js';
import { app } from '../../app/state.js';
import { showHint } from '../../tutorial/hint.js';
import { goalOf } from '../goals/list.js';

const FADE_MS = 3200;

/** Al empezar una constelación: la casilla del marcador cambia de nombre y el objetivo se anuncia arriba. */
export function levelHint(game) {
  const label = document.querySelector('.stat-lines span');
  const level = game.hooks.level;
  label.textContent = game.hooks.progressLabel || 'Líneas';
  const intro = game.hooks.intro; // los modos Arcade explican su regla al empezar
  if (!level && !intro) return;
  const hint = $('hint');
  hint.classList.add('top');
  hint.classList.remove('faded');
  if (level) showHint(goalOf(level.spec.goal).text(level.spec.goal), level.sky.name);
  else showHint(intro, game.hooks.name);
  setTimeout(() => { if (app.game === game) hint.classList.add('faded'); }, FADE_MS);
}
