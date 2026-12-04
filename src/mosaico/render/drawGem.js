import { gemSprite } from '../../render/sprites/gemSprite.js';

/** Dibuja un bloque de color en (x, y) de lado s (píxeles CSS), con su escala y opacidad. */
export function drawGem(ctx, dpr, color, x, y, s, scale = 1, alpha = 1) {
  if (alpha <= 0 || scale <= 0) return;
  const img = gemSprite(color, Math.max(4, Math.round(s * dpr)));
  const k = s * scale, o = (s - k) / 2;
  if (alpha < 1) ctx.globalAlpha = alpha;
  ctx.drawImage(img, x + o, y + o, k, k);
  if (alpha < 1) ctx.globalAlpha = 1;
}
