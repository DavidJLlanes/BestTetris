import { pieceCells } from '../../core/pieces/pieceCells.js';

/** Centro de la pieza activa en celdas: x en el medio de sus columnas y top en su borde de arriba. */
export function pieceCenter(p) {
  const cells = pieceCells(p);
  const xs = cells.map(([x]) => x), ys = cells.map(([, y]) => y);
  return { x: (Math.min(...xs) + Math.max(...xs) + 1) / 2, top: Math.min(...ys), bottom: Math.max(...ys) + 1 };
}
