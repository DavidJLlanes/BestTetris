import { tileSprite } from './tileSprite.js';
import { FONT } from '../../config/font.js';

/** Obstáculos encima de los bloques: gemas que brillan, hielo, candados y bombas con su cuenta atrás. */
export function drawTiles(ctx, dpr, game, layout, t) {
  const { size, cell, board } = layout, px = Math.max(4, Math.round(cell * dpr));
  game.tiles.forEach((tile, i) => {
    if (!tile || tile.k === 'stone') return;
    const x = board.x + (i % size) * cell, y = board.y + Math.floor(i / size) * cell;
    if (tile.k === 'gem') {
      const k = 1 + Math.sin(t * 3 + i) * 0.06;
      ctx.drawImage(tileSprite('gem', 0, px), x + (cell - cell * k) / 2, y + (cell - cell * k) / 2, cell * k, cell * k);
      return;
    }
    ctx.drawImage(tileSprite(tile.k, tile.n || 0, px), x, y, cell, cell);
    if (tile.k === 'bomb') drawCount(ctx, tile.n, x, y, cell, t);
  });
}

/** Número de la bomba: late en rojo cuando le quedan 3 piezas o menos. */
function drawCount(ctx, n, x, y, cell, t) {
  const hot = n <= 3, k = hot ? 1 + Math.max(0, Math.sin(t * 8)) * 0.15 : 1;
  ctx.save();
  ctx.font = `900 ${cell * 0.36 * k}px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = hot ? '#ff5c7a' : '#fff'; ctx.shadowColor = hot ? '#ff3355' : 'transparent'; ctx.shadowBlur = hot ? cell * 0.3 : 0;
  ctx.fillText(n, x + cell / 2, y + cell * 0.57);
  ctx.restore();
}
