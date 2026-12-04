import { fitsAnywhere } from '../board/fitsAnywhere.js';
import { variants } from '../shapes/variants.js';
import { makePiece } from '../shapes/makePiece.js';
import { SHAPES } from '../../config/shapes.js';

/** ¿Cabe la pieza en algún sitio, girándola si quedan giros? */
function fitsSomehow(game, p) {
  if (fitsAnywhere(game.grid, game.size, p)) return true;
  if (!(game.spins > 0)) return false;
  const n = variants(SHAPES[p.shape].rows).length;
  for (let r = 1; r < n; r++) if (fitsAnywhere(game.grid, game.size, makePiece(p.shape, p.rot + r))) return true;
  return false;
}

/** ¿Está la partida sin salida? Ninguna pieza de la bandeja cabe, ni siquiera girándola. */
export function noMoves(game) {
  const left = game.tray.filter(Boolean);
  return left.length > 0 && !left.some((p) => fitsSomehow(game, p));
}
