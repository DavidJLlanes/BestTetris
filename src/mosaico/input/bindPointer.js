import { $ } from '../../util/dom.js';
import { app } from '../../app/state.js';
import { setInput } from '../../input/setInput.js';
import { mz } from '../flow/state.js';
import { slotAt, startDrag } from './startDrag.js';
import { moveDrag } from './moveDrag.js';
import { endDrag } from './endDrag.js';

const local = (e, el) => { const r = el.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };

/**
 * Dedo y ratón: se coge una pieza de la bandeja (tocando cerca vale), se arrastra y se suelta.
 * En táctil la pieza flota por encima del dedo para verla siempre. Un solo dedo a la vez.
 */
export function bindPointer() {
  const el = $('mz-stage');
  let id = null;
  el.addEventListener('pointerdown', (e) => {
    if (app.screen !== 'mosaico' || !mz.game || mz.game.over || id !== null || !mz.layout) return;
    const [x, y] = local(e, el);
    const slot = slotAt(mz.layout, x, y);
    if (slot < 0) return;
    const touch = e.pointerType !== 'mouse';
    setInput(touch ? 'touch' : 'keys');
    if (!startDrag(slot, x, y, touch)) return;
    id = e.pointerId;
    try { el.setPointerCapture(id); } catch { /* sin captura */ }
    moveDrag(x, y);
    e.preventDefault();
  });
  el.addEventListener('pointermove', (e) => { if (e.pointerId === id) moveDrag(...local(e, el)); });
  const up = (cancel) => (e) => { if (e.pointerId !== id) return; id = null; endDrag(cancel || app.screen !== 'mosaico'); };
  el.addEventListener('pointerup', up(false));
  el.addEventListener('pointercancel', up(true));
  el.addEventListener('lostpointercapture', (e) => { if (e.pointerId === id) { id = null; endDrag(true); } });
}
