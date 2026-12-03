/** Sello: un lacre redondo con brillo en la esquina de abajo a la izquierda del bloque. */
export function paintSeal(ctx, s, color) {
  const cx = s * 0.28, cy = s * 0.72, r = s * 0.17;
  ctx.fillStyle = 'rgba(0, 0, 0, .45)';
  ctx.beginPath(); ctx.arc(cx, cy + s * 0.02, r * 1.08, 0, Math.PI * 2); ctx.fill();
  const g = ctx.createRadialGradient(cx - r * 0.4, cy - r * 0.4, r * 0.1, cx, cy, r);
  g.addColorStop(0, '#ffffff'); g.addColorStop(0.35, color); g.addColorStop(1, color);
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(255, 255, 255, .85)';
  ctx.lineWidth = Math.max(1, s * 0.025);
  ctx.beginPath(); ctx.arc(cx, cy, r * 0.55, 0, Math.PI * 2); ctx.stroke();
}
