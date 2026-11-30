/** Dónde se dibuja el héroe ahora (en celdas, esquina de su casilla): anda, salta en arco o cae acelerando. */
export function heroPos(h) {
  const k = Math.min(1, h.dur ? h.t / h.dur : 1);
  if (h.kind === 'walk') return { x: h.fx + (h.x - h.fx) * k, y: h.fy + (h.y - h.fy) * k };
  if (h.kind === 'jump') {
    const lift = 0.55 + Math.max(0, h.fy - h.y) * 0.35;
    return { x: h.fx + (h.x - h.fx) * k, y: h.fy + (h.y - h.fy) * k - 4 * k * (1 - k) * lift };
  }
  const kx = Math.min(1, k * 3); // al caer, primero sale del borde y luego baja acelerando
  return { x: h.fx + (h.x - h.fx) * kx, y: h.fy + (h.y - h.fy) * k * k };
}
