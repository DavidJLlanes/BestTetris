import { view } from '../../render/view.js';
import { COLS } from '../../config/board.js';
import { MAZE } from './config.js';

/** Vidas del explorador: farolillos arriba a la derecha del tablero (los perdidos, apagados). */
export function drawLives(ctx, lives) {
  const cell = view.cell, r = cell * 0.13;
  for (let i = 0; i < MAZE.lives; i++) {
    const x = COLS * cell - cell * (0.45 + i * 0.42), y = cell * 0.45, on = i < lives;
    ctx.globalAlpha = on ? 0.95 : 0.25;
    ctx.fillStyle = on ? '#ffd34f' : '#ffffff';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}
