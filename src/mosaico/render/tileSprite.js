import { roundRect } from '../../render/roundRect.js';

const cache = new Map();

function paintGemStone(ctx, s) {
  const c = s / 2, r = s * 0.24;
  const g = ctx.createLinearGradient(c - r, c - r, c + r, c + r);
  g.addColorStop(0, '#ffffff'); g.addColorStop(0.45, '#9ff3ff'); g.addColorStop(1, '#3d7bff');
  ctx.fillStyle = g; ctx.shadowColor = '#bff7ff'; ctx.shadowBlur = s * 0.18;
  ctx.beginPath(); ctx.moveTo(c, c - r); ctx.lineTo(c + r, c - r * 0.15); ctx.lineTo(c, c + r); ctx.lineTo(c - r, c - r * 0.15); ctx.closePath(); ctx.fill();
  ctx.shadowBlur = 0; ctx.fillStyle = 'rgba(255,255,255,.75)';
  ctx.beginPath(); ctx.moveTo(c, c - r); ctx.lineTo(c + r * 0.45, c - r * 0.15); ctx.lineTo(c - r * 0.45, c - r * 0.15); ctx.closePath(); ctx.fill();
}

function paintIce(ctx, s, n) {
  const m = s * 0.05;
  ctx.fillStyle = n > 1 ? 'rgba(150, 220, 255, .72)' : 'rgba(160, 225, 255, .5)';
  roundRect(ctx, m, m, s - m * 2, s - m * 2, s * 0.18); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = Math.max(1, s * (n > 1 ? 0.07 : 0.045)); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = Math.max(1, s * 0.03);
  ctx.beginPath(); ctx.moveTo(s * 0.2, s * 0.32); ctx.lineTo(s * 0.42, s * 0.2); ctx.moveTo(s * 0.62, s * 0.78); ctx.lineTo(s * 0.8, s * 0.62);
  if (n > 1) { ctx.moveTo(s * 0.22, s * 0.7); ctx.lineTo(s * 0.5, s * 0.5); ctx.lineTo(s * 0.74, s * 0.3); }
  ctx.stroke();
}

function paintLock(ctx, s) {
  ctx.strokeStyle = 'rgba(210, 200, 255, .85)'; ctx.lineWidth = s * 0.09; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(s * 0.12, s * 0.12); ctx.lineTo(s * 0.88, s * 0.88); ctx.moveTo(s * 0.88, s * 0.12); ctx.lineTo(s * 0.12, s * 0.88); ctx.stroke();
  ctx.strokeStyle = '#ffe08a'; ctx.lineWidth = s * 0.07;
  ctx.beginPath(); ctx.arc(s / 2, s * 0.44, s * 0.13, Math.PI, 0); ctx.stroke();
  const g = ctx.createLinearGradient(0, s * 0.44, 0, s * 0.74); g.addColorStop(0, '#ffe08a'); g.addColorStop(1, '#c98a00');
  ctx.fillStyle = g; roundRect(ctx, s * 0.3, s * 0.44, s * 0.4, s * 0.3, s * 0.06); ctx.fill();
  ctx.fillStyle = '#5a3a00'; ctx.fillRect(s * 0.48, s * 0.53, s * 0.04, s * 0.1);
}

function paintBomb(ctx, s) {
  const g = ctx.createRadialGradient(s * 0.42, s * 0.42, s * 0.04, s / 2, s / 2, s * 0.36);
  g.addColorStop(0, '#5a5170'); g.addColorStop(1, '#120e22');
  ctx.fillStyle = 'rgba(8, 5, 20, .55)'; roundRect(ctx, s * 0.05, s * 0.05, s * 0.9, s * 0.9, s * 0.18); ctx.fill();
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(s / 2, s * 0.55, s * 0.32, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#ffb070'; ctx.lineWidth = s * 0.05; ctx.beginPath(); ctx.moveTo(s * 0.62, s * 0.26); ctx.quadraticCurveTo(s * 0.72, s * 0.1, s * 0.84, s * 0.14); ctx.stroke();
}

const PAINT = { gem: paintGemStone, ice: paintIce, lock: paintLock, bomb: paintBomb };

/** Dibujo de un obstáculo sobre una casilla, pre-renderizado a la resolución de pantalla. */
export function tileSprite(k, n, px) {
  const key = `${k}|${n}|${px}`;
  let c = cache.get(key);
  if (c) return c;
  c = document.createElement('canvas');
  c.width = c.height = px;
  const ctx = c.getContext('2d');
  if (PAINT[k]) PAINT[k](ctx, px, n);
  cache.set(key, c);
  return c;
}
