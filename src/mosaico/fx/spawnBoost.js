import { fx } from './state.js';
import { spawnTiles } from './spawnTiles.js';

const WAVE = 0.035;
const TINT = { hammer: '#ffd34f', rocket: '#46e6ff', blast: '#ff7a5c', shuffle: '#5cff9d', spin: '#b98cff', wild: '#ff5cc8', undo: '#9fb4ff', more: '#5cff9d' };

/** Efectos de un potenciador: las casillas rotas se deshacen desde la diana, chispas y su nombre en grande. */
export function spawnBoost(r, b, arg, layout, lowFx) {
  const { size, cell, board } = layout, color = TINT[b.id] || '#fff';
  const cx = b.aim ? arg.x + 0.5 : size / 2, cy = b.aim ? arg.y + 0.5 : size / 2;
  r.cleared.forEach(({ i, color: c, tile }) => {
    const d = Math.hypot((i % size) + 0.5 - cx, Math.floor(i / size) + 0.5 - cy);
    fx.vanish.push({ i, color: c, tile, delay: d * WAVE, t: 0 });
  });
  if (b.aim === 'row') fx.bands.push({ row: true, k: arg.y, color: 'I', t: 0 });
  spawnTiles({ ...r, boom: [] }, layout, lowFx);
  const n = lowFx ? 8 : 26, x = board.x + cx * cell, y = board.y + cy * cell;
  for (let k = 0; k < n; k++) {
    const a = (k / n) * Math.PI * 2, v = 160 + Math.random() * 240;
    fx.parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 120, life: 0, max: 0.45 + Math.random() * 0.35, color, s: cell * (0.08 + Math.random() * 0.08) });
  }
  fx.texts.push({ text: b.name, sub: '', x: board.x + board.s / 2, y: board.y + Math.min(Math.max(cy, 1.5), size - 1.5) * cell, t: 0, size: cell * 0.62, color });
  if (b.aim) { fx.shake = b.aim === 'cell' ? 0.45 : 0.85; fx.glow = 0.7; }
}
