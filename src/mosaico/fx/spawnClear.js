import { COLORS } from '../../config/colors.js';
import { fx } from './state.js';
import { clearTitle } from './clearTitle.js';

const WAVE = 0.028; // segundos de retraso por casilla de distancia: la limpieza sale de la pieza como una ola

/** Efectos de una jugada que limpia: ola que deshace las casillas, haces, chispas, rótulo y temblor. */
export function spawnClear(r, layout, lowFx) {
  if (!r.n) return;
  const { size, cell, board } = layout;
  const cx = r.x + r.piece.w / 2, cy = r.y + r.piece.h / 2;
  const color = r.piece.color;
  r.cleared.forEach(({ i, color: c, tile }) => {
    const x = i % size, y = Math.floor(i / size);
    const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy);
    fx.vanish.push({ i, color: c, tile, delay: d * WAVE, t: 0 });
    const n = lowFx ? 1 : 3;
    for (let k = 0; k < n; k++) {
      const a = Math.random() * Math.PI * 2, v = 120 + Math.random() * 260;
      fx.parts.push({ x: board.x + (x + 0.5) * cell, y: board.y + (y + 0.5) * cell, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 220, life: -d * WAVE, max: 0.6 + Math.random() * 0.5, color: COLORS[c][0], s: cell * (0.12 + Math.random() * 0.14) });
    }
  });
  r.lines.rows.forEach((k) => fx.bands.push({ row: true, k, color, t: 0 }));
  r.lines.cols.forEach((k) => fx.bands.push({ row: false, k, color, t: 0 }));
  const title = clearTitle(r);
  const big = r.n >= 2 || r.combo >= 2 || r.perfect;
  fx.texts.push({ ...title, x: board.x + Math.min(Math.max(cx, 2), size - 2) * cell, y: board.y + Math.min(Math.max(cy, 1.5), size - 1.5) * cell, t: 0, size: cell * (big ? 0.78 : 0.6), color: COLORS[color][0] });
  fx.shake = Math.min(1, 0.25 + r.n * 0.18 + (r.perfect ? 0.5 : 0));
  fx.glow = Math.min(1, 0.4 + r.n * 0.2 + r.combo * 0.05);
}
