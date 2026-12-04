import { playSfx } from '../../audio/index.js';
import { boosterById } from '../config/boosters.js';
import { boostReady } from './boostReady.js';
import { fireBoost } from './fireBoost.js';
import { mz } from './state.js';

/**
 * Botón de un potenciador: los de diana se quedan esperando casilla (pulsarlo otra vez lo cancela);
 * los demás se usan al momento (el comodín, sobre la pieza elegida).
 */
export function useBoost(id) {
  const g = mz.game, b = boosterById(id);
  if (!g || g.over || mz.drag || !b) return;
  if (mz.aim && mz.aim.id === id) { mz.aim = null; playSfx('mBack'); return; }
  if (!boostReady(b)) { playSfx('denied'); return; }
  if (b.aim) {
    const c = mz.cursor, h = Math.floor(g.size / 2);
    mz.aim = { id, x: c.on ? Math.min(c.x, g.size - 1) : h, y: c.on ? Math.min(c.y, g.size - 1) : h };
    playSfx('mPick');
    return;
  }
  mz.aim = null;
  const slot = g.tray[mz.cursor.slot] ? mz.cursor.slot : g.tray.findIndex(Boolean);
  fireBoost(id, { slot });
}
