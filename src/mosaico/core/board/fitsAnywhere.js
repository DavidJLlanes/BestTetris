import { canPlace } from './canPlace.js';

/** ¿Hay algún sitio del tablero donde quepa la pieza? */
export function fitsAnywhere(grid, size, piece) {
  for (let y = 0; y <= size - piece.h; y++) for (let x = 0; x <= size - piece.w; x++) if (canPlace(grid, size, piece, x, y)) return true;
  return false;
}
