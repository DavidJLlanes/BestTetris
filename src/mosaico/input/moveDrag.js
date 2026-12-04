import { mz } from '../flow/state.js';
import { dragOrigin } from '../render/drawDragged.js';
import { targetFor } from './targetFor.js';

/** Mueve la pieza arrastrada y recalcula dónde caería. */
export function moveDrag(x, y) {
  const d = mz.drag;
  if (!d) return;
  d.x = x; d.y = y;
  refreshTarget();
}

/** Recalcula el destino con el tamaño actual de la pieza (crece al levantarla). */
export function refreshTarget() {
  const d = mz.drag;
  if (!d) return;
  const o = dragOrigin({ ...mz.layout }, { ...d, lift: 1 });
  d.target = targetFor(mz.game, mz.layout, d.piece, o.x, o.y);
}
