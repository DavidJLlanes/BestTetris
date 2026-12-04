import { roundRect } from '../../render/roundRect.js';
import { FONT } from '../../config/font.js';
import { boosterById } from '../config/boosters.js';
import { boostCells } from '../core/boost/boostCells.js';

const TIP = { cell: 'Toca la casilla que quieres romper', row: 'Toca la fila que quieres barrer', area: 'Toca el centro de la explosión' };

/**
 * Diana de un potenciador: las casillas que va a romper laten en ámbar, y sobre la bandeja (que
 * mientras tanto no se usa) se explica qué hay que tocar.
 */
export function drawAim(ctx, game, layout, aim, t) {
  if (!aim) return;
  const b = boosterById(aim.id), { board, cell, size } = layout;
  const pulse = 0.5 + Math.sin(t * 8) * 0.22;
  ctx.save();
  ctx.lineWidth = Math.max(2, cell * 0.06);
  for (const i of boostCells(size, b.aim, aim.x, aim.y)) {
    const x = board.x + (i % size) * cell, y = board.y + Math.floor(i / size) * cell;
    ctx.fillStyle = `rgba(255, 196, 60, ${pulse * 0.45})`;
    ctx.strokeStyle = `rgba(255, 220, 120, ${0.5 + pulse * 0.5})`;
    roundRect(ctx, x + cell * 0.06, y + cell * 0.06, cell * 0.88, cell * 0.88, cell * 0.18);
    ctx.fill(); ctx.stroke();
  }
  const s = layout.slots, x0 = Math.min(...s.map((r) => r.x)), y0 = Math.min(...s.map((r) => r.y));
  const w = Math.max(...s.map((r) => r.x + r.w)) - x0, h = Math.max(...s.map((r) => r.y + r.h)) - y0;
  ctx.fillStyle = 'rgba(10, 6, 30, .72)';
  roundRect(ctx, x0 + 6, y0 + 6, w - 12, h - 12, 16); ctx.fill();
  ctx.fillStyle = '#ffe08a'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const fs = Math.max(13, Math.min(18, w / 22));
  ctx.font = `800 ${fs}px ${FONT}`;
  ctx.fillText(b.name, x0 + w / 2, y0 + h / 2 - fs * 0.8);
  ctx.fillStyle = 'rgba(255, 255, 255, .8)'; ctx.font = `600 ${fs * 0.82}px ${FONT}`;
  ctx.fillText(TIP[b.aim], x0 + w / 2, y0 + h / 2 + fs * 0.5, w - 24);
  ctx.restore();
}
