import { setSandbox } from '../run/fortunaStore.js';
import { openSala } from '../flow/openSala.js';
import { playSfx } from '../../audio/index.js';
import { tutorialRun } from './tutorialRun.js';

/** Empieza el tutorial con una partida de práctica (la tuya, si la hay, queda intacta). */
export function startTutorial() {
  setSandbox(tutorialRun());
  playSfx('jUnlock');
  openSala();
}
