import { getMosaico, saveMosaico } from '../store/mosaicoStore.js';
import { tut } from './tutorialState.js';
import { renderCoach } from './renderCoach.js';

/** Termina el tutorial (visto o saltado) y lo apunta para no volver a enseñarlo. */
export function endTutorial() {
  if (!tut.on) return;
  tut.on = false;
  const data = getMosaico();
  data.tutorial = (data.tutorial || 0) + 1;
  saveMosaico();
  renderCoach();
}
