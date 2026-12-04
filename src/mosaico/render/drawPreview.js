import { drawPieceAt } from './drawPieceAt.js';
import { drawGem } from './drawGem.js';

/**
 * Dónde caerá la pieza: su sombra en el tablero y, si completa filas o columnas, esas líneas
 * se tiñen del color de la pieza y laten, para saber antes de soltar qué se va a limpiar.
 */
export function drawPreview(ctx, dpr, game, layout, piece, target, t) {
  if (!piece || !target) return;
  const { board, cell, size } = layout;
  const px = board.x + target.x * cell, py = board.y + target.y * cell;
  if (!target.valid) { drawPieceAt(ctx, dpr, piece, px, py, cell, 0.22, 'X'); return; }
  const { rows, cols } = target.lines;
  if (rows.length || cols.length) {
    const pulse = 0.55 + Math.sin(t * 9) * 0.2;
    const on = new Set();
    rows.forEach((y) => { for (let x = 0; x < size; x++) on.add(y * size + x); });
    cols.forEach((x) => { for (let y = 0; y < size; y++) on.add(y * size + x); });
    for (const i of on) if (game.grid[i]) drawGem(ctx, dpr, piece.color, board.x + (i % size) * cell, board.y + Math.floor(i / size) * cell, cell, 1, pulse);
  }
  drawPieceAt(ctx, dpr, piece, px, py, cell, 0.42);
}
