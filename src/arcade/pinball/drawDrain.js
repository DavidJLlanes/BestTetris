import { view } from '../../render/view.js';
import { HIDDEN } from '../../config/board.js';
import { stackTop } from '../shared/stackTop.js';
import { drainWidth } from './config.js';
import { COLS } from '../../config/board.js';

/** El desagüe: un brillo rojo sobre la pila en la franja del centro, donde la bola se pierde. */
export function drawDrain(ctx, g, now, calm) {
  const cell = view.cell, w = drainWidth(g.level), x0 = COLS / 2 - w / 2, x1 = COLS / 2 + w / 2;
  const beat = calm ? 0.5 : 0.5 + 0.5 * Math.sin(now / 260);
  ctx.save();
  for (let x = Math.floor(x0); x < x1; x++) {
    const a = Math.max(x, x0), b = Math.min(x + 1, x1), y = (stackTop(g.board, x) - HIDDEN) * cell;
    const grad = ctx.createLinearGradient(0, y - cell * 0.5, 0, y);
    grad.addColorStop(0, 'rgba(255,60,90,0)');
    grad.addColorStop(1, `rgba(255,60,90,${0.28 + beat * 0.2})`);
    ctx.fillStyle = grad;
    ctx.fillRect(a * cell, y - cell * 0.5, (b - a) * cell, cell * 0.5);
    ctx.fillStyle = `rgba(255,92,122,${0.6 + beat * 0.3})`;
    ctx.fillRect(a * cell, y - cell * 0.05, (b - a) * cell, cell * 0.06);
  }
  ctx.restore();
}
