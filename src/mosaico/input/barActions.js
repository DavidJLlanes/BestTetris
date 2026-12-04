import { playSfx } from '../../audio/index.js';
import { mz } from '../flow/state.js';
import { useBoost } from '../flow/useBoost.js';
import { spinSlot } from '../flow/spinSlot.js';
import { fireBoost } from '../flow/fireBoost.js';
import { barCache } from '../ui/boost/barCache.js';

/** Abre o cierra el foco de la barra de potenciadores (F en teclado, X en el mando). */
export function barToggle() {
  mz.aim = null;
  mz.bar.on = !mz.bar.on;
  mz.bar.i = Math.min(mz.bar.i, barCache.items.length - 1);
  playSfx(mz.bar.on ? 'mPick' : 'mBack');
}

/** Mueve el foco de la barra. */
export function barMove(d) {
  const n = barCache.items.length;
  mz.bar.i = (mz.bar.i + d + n) % n;
  playSfx('focus');
}

/** Usa el botón con foco (los de diana pasan a apuntar). */
export function barUse() {
  const b = barCache.items[mz.bar.i];
  if (!b) return;
  if (b.locked) { playSfx('denied'); return; }
  mz.bar.on = false;
  if (b.id === 'rotate') spinSlot(); else useBoost(b.id);
}

/** Mueve la diana por el tablero. */
export function aimMove(dx, dy) {
  const a = mz.aim, s = mz.game.size;
  a.x = Math.max(0, Math.min(s - 1, a.x + dx)); a.y = Math.max(0, Math.min(s - 1, a.y + dy));
  playSfx('focus');
}

/** Dispara el potenciador en la diana. */
export const aimFire = () => fireBoost(mz.aim.id, { x: mz.aim.x, y: mz.aim.y });

/** Cancela la diana o el foco de la barra. Devuelve si había algo que cancelar. */
export function barCancel() {
  if (!mz.aim && !mz.bar.on) return false;
  mz.aim = null; mz.bar.on = false;
  playSfx('mBack');
  return true;
}
