import { drawOrb } from '../render/drawOrb.js';
import { drawSparkle } from '../shared/drawSparkle.js';

/** Astros: una esfera dorada que late con un destello de cuatro puntas girando encima. */
export function drawAstros(ctx, astros, now, calm) {
  for (const a of astros) {
    const born = Math.min(1, a.age / 0.35), pop = 1 + (1 - born) * 0.8;
    const pulse = calm ? 0.5 : 0.5 + 0.5 * Math.sin(now / 220 + a.spin);
    const x = a.x + 0.5, y = a.y + 0.5;
    drawOrb(ctx, x, y, (0.2 + pulse * 0.04) * pop, '#ffd34f', born);
    drawSparkle(ctx, x, y, 0.42 * born, '#fff6c8', calm ? 0 : now / 900 + a.spin, 4, 0.28, 0.85 * born);
  }
}
