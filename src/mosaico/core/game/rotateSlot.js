import { rotatePiece } from '../shapes/rotatePiece.js';

/** Gira la pieza del hueco `slot` si quedan giros. Devuelve si se giró. */
export function rotateSlot(game, slot) {
  const p = game.tray[slot];
  if (game.over || !p || game.spins <= 0) return false;
  const r = rotatePiece(p);
  if (r.rot === p.rot) return false; // el cuadrado no gira
  game.tray[slot] = r;
  game.spins--;
  return true;
}
