import { COLORS } from '../config/colors.js';

const RAYS = ['Z', 'L', 'O', 'S', 'I', 'J', 'T']; // de rojo a violeta, como un arcoíris

/**
 * La luz del logotipo: un haz blanco entra por la izquierda hasta el prisma (el punto de la «i»)
 * y sale por la derecha abierto en los siete colores de las piezas. Solo degradados en 2D,
 * sin filtros ni mezclas (seguro en tabletas con poca GPU).
 */
export function drawBeam(ctx, w, h, [px, py], k, glow = 1) {
  const a = 0.5 + 0.5 * glow;
  const beam = ctx.createLinearGradient(0, 0, px, 0);
  beam.addColorStop(0, 'rgba(255,255,255,0)');
  beam.addColorStop(1, `rgba(255,255,255,${(0.55 * a).toFixed(3)})`);
  ctx.strokeStyle = beam;
  ctx.lineCap = 'round';
  ctx.lineWidth = Math.max(1.5, k * 0.28);
  ctx.beginPath(); ctx.moveTo(0, py + k * 1.6); ctx.lineTo(px, py); ctx.stroke();

  const len = w - px, spread = Math.min(h * 0.55, k * 4.2), n = RAYS.length;
  RAYS.forEach((t, i) => {
    const y0 = py - spread * 0.25 + (spread / n) * i, y1 = y0 + spread / n;
    const g = ctx.createLinearGradient(px, 0, px + len, 0);
    g.addColorStop(0, `${COLORS[t][0]}00`);
    g.addColorStop(0.12, `${COLORS[t][0]}${Math.round(170 * a).toString(16).padStart(2, '0')}`);
    g.addColorStop(1, `${COLORS[t][0]}00`);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(px + len, py + (y0 - py) * 1.0 + k * 0.4);
    ctx.lineTo(px + len, py + (y1 - py) * 1.0 + k * 0.4);
    ctx.closePath();
    ctx.fill();
  });
}

/** El prisma: un triángulo de cristal con un filo de luz, del tamaño de un bloque en perspectiva. */
export function drawPrism(ctx, [px, py], s) {
  const r = s * 0.62;
  const g = ctx.createLinearGradient(px - r, py - r, px + r, py + r);
  g.addColorStop(0, 'rgba(255,255,255,.95)');
  g.addColorStop(0.55, 'rgba(200,210,255,.75)');
  g.addColorStop(1, 'rgba(160,140,255,.85)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(px, py - r); ctx.lineTo(px + r * 0.95, py + r * 0.7); ctx.lineTo(px - r * 0.95, py + r * 0.7);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = Math.max(1, s * 0.06); ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,.55)';
  ctx.beginPath(); ctx.moveTo(px, py - r * 0.7); ctx.lineTo(px + r * 0.2, py + r * 0.45); ctx.lineTo(px - r * 0.35, py + r * 0.45); ctx.closePath(); ctx.fill();
}
