/** Esquina y lado de casilla de una pieza centrada en su hueco de la bandeja. */
export function slotOrigin(layout, slot, piece) {
  const r = layout.slots[slot], s = layout.trayCell;
  return { x: r.x + (r.w - piece.w * s) / 2, y: r.y + (r.h - piece.h * s) / 2, s };
}
