import { drawGem } from './drawGem.js';

/** Dibuja una pieza con su esquina en (x, y) y casillas de lado s. */
export function drawPieceAt(ctx, dpr, piece, x, y, s, alpha = 1, color = piece.color) {
  for (const [cx, cy] of piece.cells) drawGem(ctx, dpr, color, x + cx * s, y + cy * s, s, 1, alpha);
}
