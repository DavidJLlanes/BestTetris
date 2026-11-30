import { view } from '../../render/view.js';
import { HIDDEN } from '../../config/board.js';
import { drawOrb } from '../render/drawOrb.js';
import { drawSparkle } from '../shared/drawSparkle.js';

/** La estrella meta: cinco puntas que giran despacio y un aro que se va vaciando con su tiempo. */
export function drawStarGoal(ctx, s, now, calm) {
  if (!s) return;
  const cell = view.cell, born = Math.min(1, s.age / 0.5), left = Math.max(0, s.t / s.life);
  const bob = calm ? 0 : Math.sin(now / 400) * 0.06, x = s.x + 0.5, y = s.y + 0.5 + bob;
  const hurry = left < 0.3, color = hurry ? '#ff7b3d' : '#ffd34f';
  const beat = hurry && !calm ? 0.5 + 0.5 * Math.sin(now / 80) : 0.5;
  drawOrb(ctx, x, y, (0.28 + beat * 0.06) * born, color, 0.9);
  drawSparkle(ctx, x, y, 0.5 * born, '#fff3b0', calm ? 0 : now / 1600, 5, 0.45);
  ctx.save();
  ctx.lineCap = 'round';
  ctx.strokeStyle = color;
  ctx.globalAlpha = 0.85 * born;
  ctx.lineWidth = cell * 0.07;
  ctx.beginPath();
  ctx.arc(x * cell, (y - HIDDEN) * cell, cell * 0.68, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * left);
  ctx.stroke();
  ctx.restore();
}
