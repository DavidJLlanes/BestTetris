import { drawGem } from './drawGem.js';
import { tileSprite } from './tileSprite.js';

/** Dibuja una pieza con su esquina en (x, y) y casillas de lado s (con su gema, si trae). */
export function drawPieceAt(ctx, dpr, piece, x, y, s, alpha = 1, color = piece.color) {
  piece.cells.forEach(([cx, cy], k) => {
    drawGem(ctx, dpr, color, x + cx * s, y + cy * s, s, 1, alpha);
    if (k === piece.gem) { ctx.globalAlpha = alpha; ctx.drawImage(tileSprite('gem', 0, Math.max(4, Math.round(s * dpr))), x + cx * s, y + cy * s, s, s); ctx.globalAlpha = 1; }
  });
}
