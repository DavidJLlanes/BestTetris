import { $ } from '../../util/dom.js';
import { TUT_STEPS } from './steps.js';
import { tut } from './tutorialState.js';
import { currentStep } from './currentStep.js';

/** Bocadillo del tutorial sobre la parte de arriba del tablero (que en el tutorial empieza vacía). */
export function renderCoach() {
  const box = $('mz-coach'), s = currentStep();
  $('mz-goal').classList.toggle('mz-spot', !!s && s.hint === 'goal');
  if (!s) { box.hidden = true; return; }
  const total = TUT_STEPS.filter((x) => !x.level || $('mosaico').classList.contains('mz-level')).length;
  $('mz-coach-step').textContent = `Tutorial · ${Math.min(tut.step + 1, total)}/${total}`;
  $('mz-coach-text').textContent = s.text;
  box.hidden = false;
  box.classList.remove('in'); void box.offsetWidth; box.classList.add('in');
}
