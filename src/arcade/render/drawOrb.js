import { view } from '../../render/view.js';
import { HIDDEN } from '../../config/board.js';
import { orbSprite } from './orbSprite.js';

/** Dibuja una esfera de luz centrada en (x, y) en celdas del tablero; r = radio del núcleo en celdas. */
export function drawOrb(ctx, x, y, r, color, alpha = 1) {
  const cell = view.cell, px = Math.round(r * 2 * cell * view.dpr);
  const sprite = orbSprite(color, px), s = (sprite.width / view.dpr);
  ctx.globalAlpha = alpha;
  ctx.drawImage(sprite, x * cell - s / 2, (y - HIDDEN) * cell - s / 2, s, s);
  ctx.globalAlpha = 1;
}
