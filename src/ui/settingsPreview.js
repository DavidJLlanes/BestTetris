import { $ } from '../util/dom.js';
import { gemSprite } from '../render/sprites/gemSprite.js';
import { SHAPES } from '../config/shapes.js';

const COLS = 10, ROWS = 5;
const FLOOR = ['IIIIZZ.LLL', 'JJJ.OOSSLT', 'J.TTTOOSST']; // filas de abajo, ya colocadas
const PIECE = 'T', X = 3, FALL_S = 1.6;
const on = (id) => $(id) && $(id).checked;

/**
 * Vista previa en vivo en Ajustes: un trocito de tablero donde cae una pieza una y otra vez.
 * Se ve al momento la pieza fantasma, la cuadrícula, las chispas y el rebote según las casillas.
 * Solo corre mientras Ajustes está abierto.
 */
export function bindSettingsPreview() {
  const c = $('set-preview'), panel = $('ov-settings');
  const ctx = c.getContext('2d');
  const cells = SHAPES[PIECE].flatMap((row, y) => row.map((v, x) => (v ? [x, y] : null)).filter(Boolean));
  let raf = 0, t0 = 0, sparks = [];
  const draw = (now) => {
    raf = requestAnimationFrame(draw);
    const dpr = Math.min(2, devicePixelRatio || 1), w = c.clientWidth, h = c.clientHeight;
    if (c.width !== Math.round(w * dpr)) { c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); }
    const k = Math.min(w / COLS, h / ROWS), ox = (w - k * COLS) / 2;
    const p = ((now - t0) / 1000 % FALL_S) / FALL_S; // 0..1 de cada caída
    const landY = ROWS - FLOOR.length - 2, y = Math.min(landY, Math.floor(p * (landY + 3)) - 1);
    const landed = p > 0.86;
    if (landed && !sparks.length && on('set-particles')) sparks = Array.from({ length: 14 }, () => ({ x: ox + (X + 1.5) * k, y: (landY + 2) * k, vx: (Math.random() - 0.5) * 120, vy: -40 - Math.random() * 90, a: 1 }));
    if (!landed) sparks = [];
    const shake = landed && on('set-shake') ? Math.sin(p * 90) * 2 * (1 - p) * 6 : 0;
    ctx.setTransform(dpr, 0, 0, dpr, 0, shake * dpr);
    ctx.clearRect(0, -10, w, h + 20);
    if (on('set-grid')) {
      ctx.strokeStyle = 'rgba(255,255,255,.07)'; ctx.lineWidth = 1;
      for (let i = 0; i <= COLS; i++) { ctx.beginPath(); ctx.moveTo(ox + i * k, 0); ctx.lineTo(ox + i * k, h); ctx.stroke(); }
      for (let j = 0; j <= ROWS; j++) { ctx.beginPath(); ctx.moveTo(ox, j * k); ctx.lineTo(ox + COLS * k, j * k); ctx.stroke(); }
    }
    const gem = (t, cx, cy, a = 1) => { ctx.globalAlpha = a; ctx.drawImage(gemSprite(t, Math.round(k * dpr)), ox + cx * k, cy * k, k, k); ctx.globalAlpha = 1; };
    FLOOR.forEach((row, j) => [...row].forEach((t, i) => { if (t !== '.') gem(t, i, ROWS - FLOOR.length + j); }));
    if (on('set-ghost') && !landed) cells.forEach(([cx, cy]) => gem(PIECE, X + cx, landY + cy, 0.22));
    cells.forEach(([cx, cy]) => { if (y + cy >= 0) gem(PIECE, X + cx, (landed ? landY : y) + cy); });
    const dt = 1 / 60;
    for (const s of sparks) { s.x += s.vx * dt; s.y += s.vy * dt; s.vy += 260 * dt; s.a -= dt * 1.6; ctx.fillStyle = `rgba(200,160,255,${Math.max(0, s.a).toFixed(2)})`; ctx.fillRect(s.x, s.y, 2.5, 2.5); }
  };
  new MutationObserver(() => {
    cancelAnimationFrame(raf);
    if (!panel.hidden) { t0 = performance.now(); raf = requestAnimationFrame(draw); }
  }).observe(panel, { attributes: true, attributeFilter: ['hidden'] });
}
