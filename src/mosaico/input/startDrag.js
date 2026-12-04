import { playSfx } from '../../audio/index.js';
import { vibrate } from '../../input/haptics.js';
import { fx } from '../fx/state.js';
import { mz } from '../flow/state.js';

const HIT = 0.5; // margen alrededor del hueco de la bandeja, en fracción de su tamaño: tocar cerca también vale

/** ¿Qué hueco de la bandeja hay en (x, y)? Con margen generoso para el dedo. */
export function slotAt(layout, x, y) {
  let best = -1, dist = Infinity;
  layout.slots.forEach((r, i) => {
    const dx = Math.max(r.x - x, 0, x - (r.x + r.w)), dy = Math.max(r.y - y, 0, y - (r.y + r.h));
    const d = Math.hypot(dx, dy);
    if (d < Math.min(r.w, r.h) * HIT && d < dist) { best = i; dist = d; }
  });
  return best;
}

/** Coge la pieza de un hueco para arrastrarla. */
export function startDrag(slot, x, y, touch) {
  const piece = mz.game.tray[slot];
  if (!piece) return false;
  if (fx.back && fx.back.slot === slot) fx.back = null;
  mz.drag = { slot, piece, x, y, touch, lift: 0, target: null };
  mz.cursor.slot = slot; // el botón de girar actúa sobre la última pieza tocada
  mz.cursor.on = false;
  playSfx('mPick');
  vibrate(6);
  return true;
}
