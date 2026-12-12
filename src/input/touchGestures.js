import { app, canControl } from '../app/state.js';
import { tryMove, tryRotate, hardDrop } from '../core/game/index.js';
import { view } from '../render/view.js';
import { vibrate } from './haptics.js';
import { setInput } from './setInput.js';
import { createGesture } from './gestures/createGesture.js';
import { createPointerSlot } from './gestures/pointerSlot.js';

/** Qué hace cada acción del reconocedor sobre la partida. */
const APPLY = {
  left: (g) => tryMove(g, -1, 0) && vibrate(3),
  right: (g) => tryMove(g, 1, 0) && vibrate(3),
  down: (g) => tryMove(g, 0, 1) && g.emit('softDrop', {}),
  hard: (g) => { vibrate(14); hardDrop(g); },
  ccw: (g) => tryRotate(g, -1) && vibrate(6),
  cw: (g) => tryRotate(g, 1) && vibrate(6),
};

/**
 * Gestos sobre el tablero (ver gestures/createGesture.js): arrastrar mueve, arrastrar hacia
 * abajo baja, un golpe rápido arriba o abajo suelta de golpe y un toque gira. Un dedo cada vez.
 * El dedo se captura en el tablero y, si el navegador pierde su final (pointerup o pointercancel),
 * el siguiente toque lo sustituye (gestures/pointerSlot.js): el tablero nunca deja de responder.
 */
export function bindTouchGestures(el) {
  const slot = createPointerSlot();
  let gesture = null, game = null, left = 0;
  const drop = () => { gesture = null; game = null; slot.free(); };
  // un trazo empezado en otra partida (o antes de una pausa) no mueve la pieza de ahora
  const run = (actions, from = game) => { if (!canControl() || app.game !== from) return; for (const a of actions) APPLY[a](app.game); };
  el.addEventListener('pointerdown', (e) => {
    if (app.screen !== 'play' || e.pointerType === 'mouse' || !slot.claim(e, app.game)) return;
    setInput('touch');
    const r = el.getBoundingClientRect();
    left = r.left;
    game = app.game;
    gesture = createGesture(e.clientX - left, e.clientY, e.timeStamp, view.cell, r.width);
    try { el.setPointerCapture(e.pointerId); } catch { /* sin captura: el dedo sigue valiendo dentro del tablero */ }
  });
  el.addEventListener('pointermove', (e) => {
    if (!gesture || !slot.owns(e)) return;
    const list = e.getCoalescedEvents ? e.getCoalescedEvents() : [];
    for (const ev of list.length ? list : [e]) run(gesture.move(ev.clientX - left, ev.clientY, ev.timeStamp));
  });
  el.addEventListener('pointerup', (e) => {
    if (!gesture || !slot.owns(e)) return;
    const g = gesture, from = game; drop();
    run(g.end(e.clientX - left, e.clientY, e.timeStamp), from);
  });
  const lost = (e) => { if (slot.owns(e)) drop(); };
  el.addEventListener('pointercancel', lost);
  el.addEventListener('lostpointercapture', lost); // tras pointerup ya no es suyo: no hace nada
  // al salir de la app o perder el foco, el dedo de ahora deja de contar (su final puede no llegar)
  addEventListener('blur', drop);
  document.addEventListener('visibilitychange', () => { if (document.hidden) drop(); });
}
