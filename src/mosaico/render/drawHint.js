import { tut } from '../tutorial/tutorialState.js';
import { currentStep } from '../tutorial/currentStep.js';
import { hintMove } from '../tutorial/hintMove.js';
import { slotOrigin } from './slotOrigin.js';
import { drawPieceAt } from './drawPieceAt.js';

const CYCLE = 2.4; // segundos de cada pasada de la mano
const ease = (k) => (k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2);
let memo = { key: '', move: null };

/** Yema del dedo: círculo claro con un anillo que se abre al tocar. */
function finger(ctx, x, y, r, a, press) {
  ctx.globalAlpha = a;
  ctx.fillStyle = 'rgba(255, 255, 255, .9)';
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#46e6ff'; ctx.lineWidth = r * 0.18;
  ctx.globalAlpha = a * (1 - press);
  ctx.beginPath(); ctx.arc(x, y, r * (1.2 + press * 1.3), 0, Math.PI * 2); ctx.stroke();
  ctx.globalAlpha = 1;
}

/** Mano del tutorial: lleva la mejor pieza a su sitio (o toca la bandeja para enseñar a girar). */
export function drawHint(ctx, dpr, game, layout, drag) {
  const s = currentStep();
  if (!s || drag || game.over || (s.hint !== 'move' && s.hint !== 'tap')) return;
  const key = `${game.placed}:${game.spins}:${game.tray.map((p) => p && p.shape + p.rot).join()}`;
  if (memo.key !== key) memo = { key, move: hintMove(game) };
  const m = memo.move;
  if (!m) return;
  const k = (tut.t % CYCLE) / CYCLE, r = layout.cell * 0.3;
  const o = slotOrigin(layout, m.slot, m.piece);
  const sx = o.x + (m.piece.w * o.s) / 2, sy = o.y + (m.piece.h * o.s) / 2;
  if (s.hint === 'tap') { finger(ctx, sx, sy, r, Math.min(1, k * 6, (1 - k) * 4), (k * 2) % 1); return; }
  const c = layout.cell, tx = layout.board.x + (m.x + m.piece.w / 2) * c, ty = layout.board.y + (m.y + m.piece.h / 2) * c;
  drawPieceAt(ctx, dpr, m.piece, layout.board.x + m.x * c, layout.board.y + m.y * c, c, 0.22 + 0.12 * Math.sin(tut.t * 5));
  const move = ease(Math.min(1, Math.max(0, (k - 0.15) / 0.55)));
  const x = sx + (tx - sx) * move, y = sy + (ty - sy) * move, size = o.s + (c - o.s) * move;
  const a = Math.min(1, k * 8, (1 - k) * 5);
  if (k > 0.1 && k < 0.85) drawPieceAt(ctx, dpr, m.piece, x - (m.piece.w * size) / 2, y - (m.piece.h * size) / 2, size, 0.55 * a);
  finger(ctx, x, y, r, a, k < 0.15 ? 1 - k / 0.15 : 1);
}
