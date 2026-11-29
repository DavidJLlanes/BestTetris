const cache = new Map();

/**
 * Esfera de luz pintada una vez en un lienzo aparte: núcleo blanco y halo de color que acaba
 * totalmente transparente (sin modos de mezcla: se ve igual en Safari, Chrome y Brave).
 */
export function orbSprite(color, px) {
  const key = `${color}|${px}`;
  let c = cache.get(key);
  if (c) return c;
  const size = Math.max(8, Math.ceil(px * 4));
  c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d'), m = size / 2;
  const halo = ctx.createRadialGradient(m, m, 0, m, m, m);
  halo.addColorStop(0, hexA(color, 0.55));
  halo.addColorStop(0.35, hexA(color, 0.22));
  halo.addColorStop(1, hexA(color, 0));
  ctx.fillStyle = halo;
  ctx.beginPath(); ctx.arc(m, m, m, 0, Math.PI * 2); ctx.fill();
  const core = ctx.createRadialGradient(m - px * 0.12, m - px * 0.12, 0, m, m, px * 0.5);
  core.addColorStop(0, '#ffffff');
  core.addColorStop(0.55, '#ffffff');
  core.addColorStop(1, hexA(color, 0.9));
  ctx.fillStyle = core;
  ctx.beginPath(); ctx.arc(m, m, px * 0.5, 0, Math.PI * 2); ctx.fill();
  cache.set(key, c);
  return c;
}

/** '#rrggbb' + alfa → rgba(). */
export function hexA(hex, a) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`;
}
