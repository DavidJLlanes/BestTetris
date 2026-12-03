import { spawn } from '../../core/game/spawn.js';
import { extendRound } from '../runas/extendRound.js';
import { drawRaw } from '../runas/drawRaw.js';

/**
 * Descarte: tiras la pieza que cae y sale la siguiente, sin gastar ninguna de las piezas de la
 * ronda. Hay pocos por ronda (c.discards).
 */
export function discardPiece(g) {
  const c = g.custom;
  if (!g.cur || g.clearing || g.over || c.discards <= 0) return false;
  c.discards--; c.discarded++;
  extendRound(g, 1, drawRaw, { count: false });
  c.curCard = null; g.cur = null;
  g.emit('fortunaDiscard', { left: c.discards });
  spawn(g);
  return true;
}
