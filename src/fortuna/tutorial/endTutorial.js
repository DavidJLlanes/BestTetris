import { setSandbox, inSandbox, getMeta, saveFortuna } from '../run/fortunaStore.js';
import { goMenu } from '../../app/goMenu.js';
import { openFortuna } from '../flow/openFortuna.js';
import { hideCoach } from './coach.js';
import { hideHint } from '../../tutorial/hint.js';

/** Termina el tutorial: quita la partida de práctica, lo apunta como hecho y vuelve al inicio de Fortuna. */
export function endTutorial({ back = true } = {}) {
  if (!inSandbox()) return;
  setSandbox(null);
  getMeta().tutorialDone = true;
  saveFortuna();
  hideCoach();
  hideHint();
  if (back) { goMenu(); openFortuna(); }
}
