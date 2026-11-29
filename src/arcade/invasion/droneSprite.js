import { DRONE_ART } from './droneArt.js';

const cache = new Map();

/**
 * Dron pintado una vez en un lienzo aparte, con su luz alrededor ya incluida.
 * px = tamaño del dron en píxeles reales; el lienzo lleva un margen de medio dron para la luz.
 */
export function droneSprite(kind, frame, px) {
  const key = `${kind}|${frame}|${px}`;
  let c = cache.get(key);
  if (c) return c;
  const art = DRONE_ART[kind], rows = art.frames[frame];
  const pad = Math.round(px / 2), size = px + pad * 2, unit = px / 7;
  c = document.createElement('canvas');
  c.width = c.height = Math.ceil(size);
  const ctx = c.getContext('2d');
  ctx.shadowColor = art.color;
  ctx.shadowBlur = px * 0.35;
  ctx.fillStyle = art.color;
  const top = pad + (px - unit * rows.length) / 2;
  rows.forEach((row, y) => [...row].forEach((ch, x) => {
    if (ch === '#') ctx.fillRect(pad + x * unit + 0.4, top + y * unit + 0.4, unit - 0.8, unit - 0.8);
  }));
  ctx.shadowBlur = 0;
  ctx.fillStyle = 'rgba(255,255,255,0.55)'; // brillo de cristal en la mitad de arriba
  rows.slice(0, 2).forEach((row, y) => [...row].forEach((ch, x) => {
    if (ch === '#') ctx.fillRect(pad + x * unit + 0.4, top + y * unit + 0.4, unit - 0.8, (unit - 0.8) * 0.45);
  }));
  cache.set(key, c);
  return c;
}
