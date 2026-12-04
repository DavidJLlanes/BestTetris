import { fx } from './state.js';

const TEXT = { win: '¡Nivel superado!', pieces: 'Sin piezas', stuck: 'Sin sitio', bomb: '¡Bum!' };

/** Rótulo del final y, si se gana, una lluvia de chispas desde todo el tablero. */
export function spawnEnd(game, layout) {
  const { board, cell } = layout, win = game.won;
  fx.texts.push({ text: TEXT[game.end] || TEXT.stuck, sub: win ? '' : 'Inténtalo otra vez', x: board.x + board.s / 2, y: board.y + board.s * 0.45, t: -0.25, size: cell * (win ? 0.95 : 0.8), color: win ? '#ffe08a' : '#ff9db0' });
  if (!win) return;
  fx.glow = 1;
  for (let k = 0; k < 70; k++) {
    const a = Math.random() * Math.PI * 2, v = 200 + Math.random() * 420;
    fx.parts.push({ x: board.x + board.s / 2, y: board.y + board.s / 2, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 300, life: -0.2 - Math.random() * 0.2, max: 1 + Math.random() * 0.6, color: ['#ffe08a', '#5cff9d', '#46e6ff', '#ff5fdc'][k % 4], s: cell * (0.1 + Math.random() * 0.14) });
  }
}
