import { app } from '../../app/state.js';
import { $ } from '../../util/dom.js';
import { initAudio } from '../../audio/index.js';
import { hideOverlays } from '../../ui/overlays.js';
import { createGame } from '../core/game/createGame.js';
import { resetFx } from '../fx/resetFx.js';
import { mz } from './state.js';

/** Empieza una partida de Mosaico (por ahora, la partida libre). */
export function startMosaico(kind = 'free') {
  initAudio();
  mz.kind = kind;
  mz.game = createGame();
  mz.drag = null; mz.overAt = 0; mz.shown = false;
  mz.cursor.slot = 0; mz.cursor.x = 2; mz.cursor.y = 2;
  resetFx();
  hideOverlays();
  app.game = null;
  app.modeId = 'mosaico';
  document.body.classList.add('mosaico-on');
  $('mosaico').hidden = false;
  app.screen = 'mosaico';
}
