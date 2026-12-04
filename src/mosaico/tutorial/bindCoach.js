import { $ } from '../../util/dom.js';
import { menuChord } from '../../audio/index.js';
import { startMosaico } from '../flow/startMosaico.js';
import { endTutorial } from './endTutorial.js';
import { tut } from './tutorialState.js';

/** Botón «Saltar» del bocadillo y «Repetir el tutorial» de las reglas (juega otra vez el nivel 1 guiado). */
export function bindCoach() {
  $('mz-coach-skip').addEventListener('click', endTutorial);
  $('mz-retut').addEventListener('click', () => { tut.again = true; menuChord(); startMosaico('level', 1); });
}
