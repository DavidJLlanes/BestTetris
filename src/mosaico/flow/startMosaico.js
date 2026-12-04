import { app } from '../../app/state.js';
import { $ } from '../../util/dom.js';
import { initAudio, playSfx } from '../../audio/index.js';
import { hideOverlays } from '../../ui/overlays.js';
import { createGame } from '../core/game/createGame.js';
import { buildLevel } from '../levels/buildLevel.js';
import { freeSet } from '../progress/freeSet.js';
import { dailyLevel } from '../daily/dailyLevel.js';
import { resetFx } from '../fx/resetFx.js';
import { resetHud } from '../ui/hud/resetHud.js';
import { resetBar } from '../ui/boost/resetBar.js';
import { setRescue } from './setRescue.js';
import { needsTutorial } from '../tutorial/needsTutorial.js';
import { setupTutorial } from '../tutorial/setupTutorial.js';
import { renderCoach } from '../tutorial/renderCoach.js';
import { tut } from '../tutorial/tutorialState.js';
import { mz } from './state.js';

/** Empieza una partida de Mosaico: la libre, el nivel n de la ciudad o el reto del día. */
export function startMosaico(kind = 'free', n = mz.levelN) {
  initAudio();
  mz.kind = kind;
  mz.levelN = n;
  mz.level = kind === 'level' ? buildLevel(n) : kind === 'daily' ? dailyLevel() : null;
  mz.game = createGame(mz.level || { set: freeSet() });
  setRescue(mz.game, kind);
  tut.on = false;
  if (needsTutorial(kind, n)) setupTutorial(mz.game);
  mz.drag = null; mz.overAt = 0; mz.aim = null; mz.bar.on = false;
  mz.cursor.slot = 0; mz.cursor.x = 2; mz.cursor.y = 2;
  resetFx();
  hideOverlays();
  app.game = null;
  app.modeId = 'mosaico';
  document.body.classList.add('mosaico-on');
  const root = $('mosaico');
  root.hidden = false;
  root.classList.toggle('mz-level', !!mz.level);
  if (mz.level) { root.style.setProperty('--mz-a', mz.level.color); }
  else root.style.removeProperty('--mz-a');
  resetHud(mz);
  resetBar();
  app.screen = 'mosaico';
  renderCoach();
  if (mz.level && mz.level.boss) playSfx('mBossIn');
}
