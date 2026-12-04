import { $ } from '../../util/dom.js';
import { app } from '../../app/state.js';
import { playSfx } from '../../audio/index.js';
import { setInput } from '../../input/setInput.js';
import { mz } from '../flow/state.js';
import { fireBoost } from '../flow/fireBoost.js';
import { spinSlot } from '../flow/spinSlot.js';
import { slotAt, startDrag } from './startDrag.js';
import { moveDrag } from './moveDrag.js';
import { endDrag } from './endDrag.js';
import { cellAt } from './cellAt.js';

const local = (e, el) => { const r = el.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
const TAP_MOVE = 10, TAP_TIME = 0.35; // un toque corto sin mover la pieza la gira

/**
 * Dedo y ratón: se coge una pieza de la bandeja (tocando cerca vale), se arrastra y se suelta; un
 * toque corto la gira. Con un potenciador de diana, se toca (o arrastra) sobre el tablero y se
 * suelta para usarlo. En táctil la pieza flota por encima del dedo. Un solo dedo a la vez.
 */
export function bindPointer() {
  const el = $('mz-stage');
  let id = null, mode = '', start = null;
  el.addEventListener('pointerdown', (e) => {
    if (app.screen !== 'mosaico' || !mz.game || mz.game.over || id !== null || !mz.layout) return;
    const [x, y] = local(e, el);
    const touch = e.pointerType !== 'mouse';
    setInput(touch ? 'touch' : 'keys');
    if (mz.aim) {
      const c = cellAt(mz.layout, x, y);
      if (c) { Object.assign(mz.aim, c); mode = 'aim'; }
      else { mz.aim = null; playSfx('mBack'); if (slotAt(mz.layout, x, y) < 0) return; }
    }
    if (mode !== 'aim') {
      const slot = slotAt(mz.layout, x, y);
      if (slot < 0 || !startDrag(slot, x, y, touch)) return;
      mode = 'drag'; start = { x, y, t: performance.now() / 1000, slot };
      moveDrag(x, y);
    }
    id = e.pointerId;
    try { el.setPointerCapture(id); } catch { /* sin captura */ }
    e.preventDefault();
  });
  el.addEventListener('pointermove', (e) => {
    if (e.pointerId !== id) return;
    const [x, y] = local(e, el);
    if (mode === 'aim') { const c = cellAt(mz.layout, x, y); if (c && mz.aim) Object.assign(mz.aim, c); }
    else moveDrag(x, y);
  });
  const finish = (cancel, e) => {
    const m = mode; id = null; mode = '';
    if (m === 'aim') {
      const c = !cancel && e && cellAt(mz.layout, ...local(e, el));
      if (c && mz.aim && app.screen === 'mosaico') fireBoost(mz.aim.id, c);
      return;
    }
    const tap = !cancel && e && start && Math.hypot(...local(e, el).map((v, k) => v - (k ? start.y : start.x))) < TAP_MOVE && performance.now() / 1000 - start.t < TAP_TIME;
    if (tap && mz.drag) { mz.drag = null; spinSlot(start.slot); return; }
    endDrag(cancel || app.screen !== 'mosaico');
  };
  el.addEventListener('pointerup', (e) => { if (e.pointerId === id) finish(false, e); });
  el.addEventListener('pointercancel', (e) => { if (e.pointerId === id) finish(true); });
  el.addEventListener('lostpointercapture', (e) => { if (e.pointerId === id) finish(true); });
}
