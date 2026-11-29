/**
 * Mancha de luz suave de un color, pintada una sola vez en un lienzo aparte y reutilizada con
 * drawImage. El degradado llega a transparencia total antes del borde (al 90 % del radio), así que
 * el cuadrado del lienzo nunca se ve, en ningún navegador. Sin filtros ni modos de mezcla.
 */
const SIZE = 128, cache = new Map();

const rgb = (hex) => {
  if (!/^#[0-9a-f]{6}$/i.test(hex)) return '255,255,255';
  const n = parseInt(hex.slice(1), 16);
  return `${n >> 16},${(n >> 8) & 255},${n & 255}`;
};

export function lightSprite(color) {
  let c = cache.get(color);
  if (c) return c;
  c = document.createElement('canvas');
  c.width = c.height = SIZE;
  const ctx = c.getContext('2d'), h = SIZE / 2, k = rgb(color);
  const g = ctx.createRadialGradient(h, h, 0, h, h, h * 0.9);
  g.addColorStop(0, `rgba(${k},1)`);
  g.addColorStop(0.35, `rgba(${k},.45)`);
  g.addColorStop(0.7, `rgba(${k},.12)`);
  g.addColorStop(1, `rgba(${k},0)`);
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(h, h, h * 0.9, 0, Math.PI * 2); ctx.fill();
  cache.set(color, c);
  return c;
}
