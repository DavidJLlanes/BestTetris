import { COLS, ROWS } from '../../config/board.js';
import { fx } from '../../effects/state.js';
import { view } from '../view.js';

const CELL_IN = 0.28; // lo que tarda cada casilla en encenderse y asentarse

/**
 * Intro de partida: durante la cuenta atrás el tablero se ensambla casilla a casilla, de abajo
 * arriba y del centro a los lados, con un destello de cristal que se asienta en la rejilla.
 */
export function drawIntro(ctx) {
  const it = fx.intro;
  if (!it) return;
  const cell = view.cell, t = it.t, m = cell * 0.1, w = cell - m * 2;
  // Todo lo que aún no se ha ensamblado queda a oscuras
  for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
    const delay = (ROWS - 1 - y) * 0.052 + Math.abs(x - (COLS - 1) / 2) * 0.022;
    const k = (t - delay) / CELL_IN;
    if (k >= 1) continue;
    const px = x * cell, py = y * cell;
    if (k <= 0) { ctx.fillStyle = 'rgba(6,4,16,.92)'; ctx.fillRect(px, py, cell, cell); continue; }
    ctx.fillStyle = `rgba(6,4,16,${(0.92 * (1 - k)).toFixed(3)})`;
    ctx.fillRect(px, py, cell, cell);
    const a = Math.sin(k * Math.PI); // se enciende y se apaga
    ctx.fillStyle = `rgba(190,160,255,${(a * 0.55).toFixed(3)})`;
    const s = w * (0.6 + 0.4 * k);
    ctx.fillRect(px + (cell - s) / 2, py + (cell - s) / 2, s, s);
  }
}

/** Duración total del ensamblado (la última casilla de arriba en la esquina). */
export const INTRO_TIME = (ROWS - 1) * 0.052 + ((COLS - 1) / 2) * 0.022 + CELL_IN;
