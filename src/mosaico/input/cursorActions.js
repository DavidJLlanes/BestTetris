import { playSfx } from '../../audio/index.js';
import { mz } from '../flow/state.js';
import { commitPlay } from '../flow/commitPlay.js';
import { cursorTarget } from './cursorTarget.js';

/** Enciende el cursor (la primera pulsación solo lo muestra) y lo encaja. */
function wake() {
  const c = mz.cursor, g = mz.game;
  if (!g.tray[c.slot]) c.slot = g.tray.findIndex(Boolean);
  const was = c.on;
  c.on = true;
  cursorTarget(g, c);
  return was;
}

/** Mueve la pieza elegida una casilla. */
export function cursorMove(dx, dy) {
  if (!wake()) return;
  mz.cursor.x += dx; mz.cursor.y += dy;
  cursorTarget(mz.game, mz.cursor);
  playSfx('focus');
}

/** Cambia a la pieza siguiente (d = 1) o anterior (d = -1) de la bandeja. */
export function cursorSelect(d) {
  wake();
  const g = mz.game, n = g.tray.length;
  for (let k = 1; k <= n; k++) {
    const s = (mz.cursor.slot + d * k + n * 2) % n;
    if (g.tray[s]) { mz.cursor.slot = s; break; }
  }
  cursorTarget(g, mz.cursor);
  playSfx('mPick');
}

/** Coloca la pieza elegida donde está el cursor (si no cabe, suena a negativa). */
export function cursorPlace() {
  if (!wake()) return;
  const c = mz.cursor;
  if (!c.target || !c.target.valid || !commitPlay(c.slot, c.x, c.y)) { playSfx('denied'); return; }
  const g = mz.game;
  if (!g.tray[c.slot]) c.slot = Math.max(0, g.tray.findIndex(Boolean));
  cursorTarget(g, c);
}

/** Elige directamente el hueco n (teclas 1, 2 y 3). */
export function cursorPick(slot) {
  if (!mz.game.tray[slot]) return;
  wake();
  mz.cursor.slot = slot;
  cursorTarget(mz.game, mz.cursor);
  playSfx('mPick');
}
