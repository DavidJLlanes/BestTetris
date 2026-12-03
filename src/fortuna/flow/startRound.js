import { startGame } from '../../app/startGame.js';
import { getRun, saveFortuna } from '../run/fortunaStore.js';
import { makeRoundMode } from '../round/makeRoundMode.js';

/** Empieza la ronda actual de la partida guardada. */
export function startRound() {
  const run = getRun();
  if (!run) return;
  run.phase = 'play';
  saveFortuna();
  const mode = makeRoundMode(run);
  mode.relaunch = startRound; // «otra vez» repite la ronda (la partida guardada no cambia a medias)
  startGame(mode);
}
