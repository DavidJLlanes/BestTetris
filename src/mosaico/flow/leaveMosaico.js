import { app } from '../../app/state.js';
import { $ } from '../../util/dom.js';
import { mz } from './state.js';
import { resetFx } from '../fx/resetFx.js';
import { tut } from '../tutorial/tutorialState.js';
import { renderCoach } from '../tutorial/renderCoach.js';

/** Sale de la pantalla de juego de Mosaico (la partida sin terminar no cuenta). */
export function leaveMosaico() {
  mz.game = null; mz.drag = null; mz.overAt = 0;
  resetFx();
  tut.on = false; renderCoach(); // un tutorial a medias se repite la próxima vez
  document.body.classList.remove('mosaico-on');
  $('mosaico').hidden = true;
  if (['mosaico', 'mpause', 'mover'].includes(app.screen)) app.screen = 'menu';
}
