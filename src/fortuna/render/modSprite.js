/**
 * Dibujo de cada mejora sobre un bloque, pintado una vez por tamaño en un lienzo aparte (sin filtros
 * ni modos de mezcla, seguro en Safari). Fondo transparente: encima se ve la gema de siempre.
 */
import { SELLOS } from '../config/sellos.js';
import { paintSeal } from './paintSeal.js';

const cache = new Map();

const PAINT = {
  cristal(ctx, s) {
    ctx.fillStyle = 'rgba(230, 250, 255, .32)';
    ctx.fillRect(s * 0.08, s * 0.08, s * 0.84, s * 0.84);
    ctx.strokeStyle = 'rgba(255, 255, 255, .95)';
    ctx.lineWidth = Math.max(1, s * 0.06);
    ctx.strokeRect(s * 0.1, s * 0.1, s * 0.8, s * 0.8);
    ctx.lineWidth = Math.max(1, s * 0.05);
    ctx.beginPath(); ctx.moveTo(s * 0.22, s * 0.55); ctx.lineTo(s * 0.55, s * 0.22); ctx.moveTo(s * 0.38, s * 0.74); ctx.lineTo(s * 0.74, s * 0.38); ctx.stroke();
  },
  oro(ctx, s) {
    const g = ctx.createLinearGradient(0, 0, s, s);
    g.addColorStop(0, '#fff3b0'); g.addColorStop(0.5, '#ffc93d'); g.addColorStop(1, '#b8740c');
    ctx.strokeStyle = g;
    ctx.lineWidth = Math.max(2, s * 0.12);
    ctx.strokeRect(s * 0.1, s * 0.1, s * 0.8, s * 0.8);
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(s * 0.72, s * 0.28, s * 0.13, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(120, 70, 0, .7)'; ctx.lineWidth = Math.max(1, s * 0.03);
    ctx.stroke();
  },
  brillo(ctx, s) {
    const c = s / 2, r = s * 0.34, k = r * 0.22;
    ctx.fillStyle = 'rgba(255, 255, 255, .95)';
    ctx.beginPath();
    ctx.moveTo(c, c - r); ctx.quadraticCurveTo(c + k, c - k, c + r, c); ctx.quadraticCurveTo(c + k, c + k, c, c + r);
    ctx.quadraticCurveTo(c - k, c + k, c - r, c); ctx.quadraticCurveTo(c - k, c - k, c, c - r); ctx.fill();
  },
  neon(ctx, s) {
    for (const [w, a] of [[0.2, 0.18], [0.12, 0.35], [0.05, 1]]) {
      ctx.strokeStyle = `rgba(255, 95, 220, ${a})`;
      ctx.lineWidth = Math.max(1, s * w);
      ctx.strokeRect(s * 0.16, s * 0.16, s * 0.68, s * 0.68);
    }
  },
};

/** Lienzo con la mejora `mod` y el sello `seal` (los dos opcionales) para bloques de `px` píxeles reales. */
export function modSprite(mod, px, seal = null) {
  const key = `${mod}:${seal}:${px}`;
  let c = cache.get(key);
  if (c) return c;
  c = document.createElement('canvas');
  c.width = c.height = Math.max(4, px);
  const ctx = c.getContext('2d');
  if (mod) PAINT[mod](ctx, c.width);
  if (seal) paintSeal(ctx, c.width, SELLOS[seal].color);
  cache.set(key, c);
  return c;
}
