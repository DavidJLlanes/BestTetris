import { playSfx } from '../../audio/index.js';
import { fx } from '../fx/state.js';
import { mz } from '../flow/state.js';
import { commitPlay } from '../flow/commitPlay.js';
import { dragOrigin } from '../render/drawDragged.js';

/** Suelta la pieza: si hay sitio válido se coloca; si no, vuelve volando a la bandeja. */
export function endDrag(cancel = false) {
  const d = mz.drag;
  if (!d) return;
  mz.drag = null;
  if (!cancel && d.target && d.target.valid && commitPlay(d.slot, d.target.x, d.target.y)) return;
  const o = dragOrigin(mz.layout, d);
  fx.back = { piece: d.piece, slot: d.slot, x: o.x, y: o.y, s: o.s, t: 0 };
  if (!cancel) playSfx('mBack');
}
