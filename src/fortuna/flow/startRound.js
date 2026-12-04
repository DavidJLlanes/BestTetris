import { startGame } from '../../app/startGame.js';
import { getRun, saveFortuna } from '../run/fortunaStore.js';
import { makeRoundMode } from '../round/makeRoundMode.js';
import { tutorialRound } from '../tutorial/tutorialRound.js';
import { goMenu } from '../../app/goMenu.js';
import { openFortuna } from './openFortuna.js';

/** Fases en las que la ronda actual está por jugar (o se dejó a medias). */
const PLAYABLE = new Set(['intro', 'play']);

/** Empieza la ronda actual de la partida guardada. */
export function startRound() {
  const run = getRun();
  if (!run) return;
  if (!PLAYABLE.has(run.phase)) { goMenu(); openFortuna(); return; } // ronda ya jugada: «otra vez» no la repite
  run.phase = 'play';
  saveFortuna();
  const mode = run.tutorial ? tutorialRound(makeRoundMode(run)) : makeRoundMode(run);
  mode.relaunch = startRound; // en el tutorial, «Reiniciar» repite la ronda; en una partida, reiniciar es perderla (ver app/forfeit)
  startGame(mode);
}
