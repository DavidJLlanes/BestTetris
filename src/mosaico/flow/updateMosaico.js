import { app } from '../../app/state.js';
import { mz } from './state.js';
import { stage } from '../ui/stage.js';
import { drawStage } from '../render/drawStage.js';
import { renderHud } from '../ui/renderHud.js';
import { keyHint } from '../ui/keyHint.js';
import { renderBar } from '../ui/boost/renderBar.js';
import { updateFx } from '../fx/updateFx.js';
import { pollPad } from '../input/pollPad.js';
import { refreshTarget } from '../input/moveDrag.js';
import { cursorTarget } from '../input/cursorTarget.js';
import { getMosaico } from '../store/mosaicoStore.js';
import { finishMosaico } from './finishMosaico.js';
import { tut } from '../tutorial/tutorialState.js';

const LIFT = 0.11; // segundos que tarda la pieza en crecer al cogerla
const RESULT_DELAY = 1.25;
let wasPlaying = false;

/** Un fotograma de Mosaico: mando, animaciones, dibujo, marcador y, al acabar, el resultado. */
export function updateMosaico(dt) {
  const t = performance.now() / 1000;
  const playing = app.screen === 'mosaico';
  if (playing) pollPad(dt, !wasPlaying);
  wasPlaying = playing;
  const g = mz.game;
  if (!g) return;
  if (mz.drag && mz.drag.lift < 1) { mz.drag.lift = Math.min(1, mz.drag.lift + dt / LIFT); refreshTarget(); }
  if (app.lastInput === 'touch') mz.cursor.on = false;
  updateFx(playing ? dt : dt * 0.5);
  if (playing && tut.on) tut.t += dt;
  if (playing && !g.over) g.time += Math.min(dt, 0.25); // tiempo jugado (para el perfil); una pestaña dormida no cuenta
  const { ctx, dpr, layout } = stage(mz);
  if (!layout) return;
  if (mz.cursor.on && !mz.aim) cursorTarget(g, mz.cursor);
  drawStage(ctx, dpr, mz, t);
  renderHud(g, mz.kind === 'level' ? ((getMosaico().levelBest || {})[mz.levelN] || 0) : mz.kind === 'daily' ? 0 : (getMosaico().best.free || 0));
  renderBar();
  keyHint();
  if (playing && g.over && mz.overAt && t > mz.overAt + RESULT_DELAY) finishMosaico();
}
