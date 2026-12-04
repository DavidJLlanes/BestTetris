import { roundRect } from '../../render/roundRect.js';

let cache = { key: '', img: null };

/** Fondo del tablero (cristal oscuro, marco y huecos vacíos), pintado una vez por tamaño. */
export function boardBase(layout, dpr) {
  const { board, size, cell } = layout;
  const key = `${board.s}|${size}|${dpr}`;
  if (cache.key === key) return cache.img;
  const pad = Math.round(cell * 0.35);
  const c = document.createElement('canvas');
  c.width = Math.ceil((board.s + pad * 2) * dpr); c.height = c.width;
  const ctx = c.getContext('2d');
  ctx.scale(dpr, dpr);
  const s = board.s + pad * 2;
  const g = ctx.createLinearGradient(0, 0, s, s);
  g.addColorStop(0, 'rgba(34, 26, 86, .92)'); g.addColorStop(1, 'rgba(12, 9, 36, .94)');
  ctx.fillStyle = g; roundRect(ctx, 0, 0, s, s, pad * 1.4); ctx.fill();
  ctx.strokeStyle = 'rgba(190, 180, 255, .22)'; ctx.lineWidth = 1.5; ctx.stroke();
  const r = cell * 0.16, m = cell * 0.06;
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const px = pad + x * cell + m, py = pad + y * cell + m, w = cell - m * 2;
    ctx.fillStyle = 'rgba(5, 3, 20, .55)'; roundRect(ctx, px, py, w, w, r); ctx.fill();
    ctx.strokeStyle = 'rgba(160, 150, 255, .07)'; ctx.lineWidth = 1; ctx.stroke();
  }
  cache = { key, img: { canvas: c, pad } };
  return cache.img;
}
