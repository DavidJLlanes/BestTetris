import { TRAMOS } from '../journey/tramos.js';

const last = { level: null };
const rand = (seed) => () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

/**
 * Cielo de la pantalla principal: la nebulosa del tramo del Viaje donde estás, un campo de
 * estrellas y, en grande y tenue, la constelación que te toca. Se pinta una sola vez (al abrir
 * el menú o cambiar el tamaño) en un lienzo quieto: cero trabajo por fotograma.
 */
export function paintMenuSky(level = last.level) {
  const c = document.getElementById('menu-sky');
  if (!c || !level) return;
  last.level = level;
  const r = c.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
  const w = Math.max(1, r.width), h = Math.max(1, r.height);
  c.width = Math.round(w * dpr); c.height = Math.round(h * dpr);
  const ctx = c.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const t = TRAMOS[level.tramo] || TRAMOS[0], [n1, n2] = t.nebula;
  const blob = (x, y, rad, col, a) => {
    const g = ctx.createRadialGradient(x, y, 0, x, y, rad);
    g.addColorStop(0, `${col}${a}`); g.addColorStop(1, `${col}00`);
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  };
  blob(w * 0.85, h * 0.12, Math.max(w, h) * 0.55, n1, '30');
  blob(w * 0.1, h * 0.75, Math.max(w, h) * 0.6, n2, '28');
  // Horizonte teñido por la hora real (amanecer, día, atardecer o noche; ver src/sky)
  const hz = getComputedStyle(document.body).getPropertyValue('--sky-h').trim();
  if (/^#[0-9a-f]{6}$/i.test(hz)) blob(w * 0.5, h * 1.08, Math.max(w, h) * 0.75, hz, '30');
  const rnd = rand(level.id.length * 7919 + 13);
  for (let i = 0; i < Math.round((w * h) / 5200); i++) {
    const s = rnd() ** 3 * 1.4 + 0.3;
    ctx.fillStyle = `rgba(255,255,255,${(0.15 + rnd() * 0.5).toFixed(2)})`;
    ctx.fillRect(rnd() * w, rnd() * h, s, s);
  }
  // la constelación, grande y tenue, en la mitad de arriba
  const size = Math.min(w, h) * 0.8, ox = w * 0.5 - size / 2, oy = h * 0.04;
  const P = ([x, y]) => [ox + (x / 100) * size, oy + (y / 100) * size];
  const { stars, lines } = level.sky;
  ctx.strokeStyle = `${n1}40`; ctx.lineWidth = 1.2; ctx.lineCap = 'round';
  for (const [a, b] of lines) { ctx.beginPath(); ctx.moveTo(...P(stars[a])); ctx.lineTo(...P(stars[b])); ctx.stroke(); }
  for (const s of stars) {
    const [x, y] = P(s), rad = 5 + s[2] * 5;
    const g = ctx.createRadialGradient(x, y, 0, x, y, rad);
    g.addColorStop(0, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g; ctx.fillRect(x - rad, y - rad, rad * 2, rad * 2);
    ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.beginPath(); ctx.arc(x, y, 0.8 + s[2] * 0.5, 0, Math.PI * 2); ctx.fill();
  }
}

export function watchMenuSky() {
  let raf = 0;
  addEventListener('resize', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => paintMenuSky()); });
}
