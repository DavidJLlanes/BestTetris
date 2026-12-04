import { playSfx } from '../../audio/index.js';
import { vibrate } from '../../input/haptics.js';
import { rotateSlot } from '../core/game/rotateSlot.js';
import { fx } from '../fx/state.js';
import { advanceTutorial } from '../tutorial/advanceTutorial.js';
import { mz } from './state.js';

/** Gira la pieza de un hueco gastando un giro (con su animación). Devuelve si giró. */
export function spinSlot(slot = mz.cursor.slot) {
  const g = mz.game;
  if (!g || g.over || mz.drag) return false;
  if (!rotateSlot(g, slot)) { playSfx('denied'); return false; }
  fx.spin = { slot, t: 0 };
  playSfx('mRotate');
  vibrate(8);
  advanceTutorial('spin');
  return true;
}
