import { app } from './state.js';
import { MAX_FRAME_DT } from '../config/timing.js';
import { tick } from '../core/game/index.js';
import { updateEffects } from '../effects/updateEffects.js';
import { updateMotion } from '../render/motion/updateMotion.js';
import { updateAutoShift } from '../input/autoShift.js';
import { pollGamepad } from '../input/gamepad/pollGamepad.js';
import { drawBoard } from '../render/drawBoard.js';
import { drawPreview } from '../render/drawPreview.js';
import { view } from '../render/view.js';
import { updateHud } from '../ui/hud.js';
import { perf } from './perf.js';
import { hitStopped } from '../effects/hitStop.js';
import { updateComboMeter } from '../ui/combo/comboMeter.js';
import { updateBoardBeat } from '../effects/boardBeat/index.js';
import { timeScale } from '../effects/slowMotion.js';
import { updateMusicTension } from './musicTension.js';
import { versusActive, updateVersus } from '../versus/versusLoop.js';
import { updateDecor } from '../decor/index.js';
import { mosaicoActive } from '../mosaico/flow/mosaicoActive.js';
import { updateMosaico } from '../mosaico/flow/updateMosaico.js';

/** Bucle principal: un paso por fotograma de pantalla (60, 120 o 144 Hz, lo que dé el monitor). */
let last = 0;
let previewKey = '';

function drawSide(g) {
  const key = g ? `${g.hold}|${g.holdUsed}|${g.queue.slice(0, g.rules.previews).join('')}|${view.version}` : `none|${view.version}`;
  if (key === previewKey) return; // solo se redibuja si cambia
  previewKey = key;
  drawPreview(view.hold, [g ? g.hold : null], 1, !!g && g.holdUsed);
  drawPreview(view.next, g ? g.queue.slice(0, g.rules.previews) : [], 5);
}

function frame(now) {
  requestAnimationFrame(frame); // primero: si algo falla en este fotograma, el siguiente llega igual
  const dt = Math.min(MAX_FRAME_DT, (now - last) / 1000 || 0);
  last = now;
  const t0 = performance.now();
  if (versusActive()) { // dos jugadores: su propio bucle, el tablero normal no se dibuja
    if (app.screen === 'vpause' || app.screen === 'vover') pollGamepad(dt);
    updateVersus(dt);
    updateDecor(dt, null);
    perf.record(dt, performance.now() - t0);
    return;
  }
  if (mosaicoActive()) { // Mosaico: su propia pantalla; en pausa y resultado, el mando navega los menús
    if (app.screen !== 'mosaico') pollGamepad(dt);
    updateMosaico(dt);
    updateDecor(dt, null);
    perf.record(dt, performance.now() - t0);
    return;
  }
  pollGamepad(dt);
  const g = app.game;
  // Pausa de impacto (un instante quieto) y cámara lenta: el juego y los efectos van más despacio
  const gdt = hitStopped(dt) ? 0 : dt * timeScale();
  if (app.screen === 'play' && g) { updateAutoShift(gdt); tick(g, gdt); }
  updateMotion(g, gdt);
  updateEffects(gdt);
  updateMusicTension(g, dt);
  updateDecor(dt, g);
  drawBoard(g, app.settings, now);
  drawSide(g);
  updateHud(g);
  updateComboMeter(g);
  updateBoardBeat(app.screen === 'play' ? g : null);
  perf.record(dt, performance.now() - t0);
}

export function startLoop() { requestAnimationFrame((t) => { last = t; frame(t); }); }
