import { fx } from './state.js';

const BURST = { gem: ['#bff7ff', '#46e6ff', '#ffffff'], ice: ['#e6fbff', '#9fe8ff'], lock: ['#ffe08a', '#ffd34f'], stone: ['#a7a3b8', '#6f6a99'], bomb: ['#ffb070', '#9b97c9'] };

function burst(x, y, colors, n, cell, up = 260) {
  for (let k = 0; k < n; k++) {
    const a = Math.random() * Math.PI * 2, v = 80 + Math.random() * 220;
    fx.parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - up, life: 0, max: 0.5 + Math.random() * 0.4, color: colors[k % colors.length], s: cell * (0.08 + Math.random() * 0.1) });
  }
}

/** Chispas propias de cada obstáculo: gemas recogidas, hielo que cruje, candados abiertos, piedra que aguanta y bombas desactivadas. */
export function spawnTiles(r, layout, lowFx) {
  const { size, cell, board } = layout, n = lowFx ? 4 : 10;
  const at = (i) => [board.x + ((i % size) + 0.5) * cell, board.y + (Math.floor(i / size) + 0.5) * cell];
  r.cleared.forEach(({ i, tile }) => { if (tile && BURST[tile.k]) burst(...at(i), BURST[tile.k], n, cell); });
  r.hits.forEach(({ i, k }) => burst(...at(i), BURST[k], k === 'stone' ? 3 : n, cell, 120));
  const gems = r.cleared.filter((c) => c.tile && c.tile.k === 'gem').length;
  if (gems) fx.texts.push({ text: `+${gems} ${gems === 1 ? 'gema' : 'gemas'}`, sub: '', x: board.x + board.s / 2, y: board.y + board.s * 0.82, t: 0.05, size: cell * 0.5, color: '#9ff3ff' });
  r.boom.forEach((i) => { burst(...at(i), ['#ff5c7a', '#ffb070', '#ffe08a'], 40, cell * 1.6, 380); fx.shake = 1; });
}
