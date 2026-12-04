import { mz } from '../flow/state.js';
import { TUT_STEPS } from './steps.js';
import { tut } from './tutorialState.js';
import { endTutorial } from './endTutorial.js';
import { renderCoach } from './renderCoach.js';

/** Siguiente paso que vale para esta partida (los de nivel no salen en la libre). */
function nextStep(i) {
  while (i < TUT_STEPS.length && TUT_STEPS[i].level && mz.kind !== 'level') i++;
  return i;
}

/** Tras una jugada ('place' con las líneas limpiadas, o 'spin'), pasa de paso si toca. */
export function advanceTutorial(what, n = 0) {
  if (!tut.on) return;
  const s = TUT_STEPS[tut.step];
  if (what === 'place') tut.placed++;
  const hit = s.until === what || (s.until === 'clear' && what === 'place' && n > 0);
  if (!hit && !(s.max && tut.placed >= s.max) && !(mz.game && mz.game.over)) return;
  tut.step = nextStep(tut.step + 1); tut.placed = 0; tut.t = 0;
  if (tut.step >= TUT_STEPS.length || mz.game.over) endTutorial();
  else renderCoach();
}
