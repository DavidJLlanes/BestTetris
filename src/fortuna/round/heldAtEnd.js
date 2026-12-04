/**
 * Se acabaron las piezas de la ronda pero queda una en la reserva: sale a jugar (con su carta)
 * en vez de perderse. Devuelve su tipo, o null si la reserva está vacía.
 */
export function heldAtEnd(g) {
  const t = g.hold, c = g.custom;
  if (!t) return null;
  g.hold = null;
  g.holdUsed = true; // no se puede volver a reservar: es la última
  c.curCard = c.holdCard || null;
  c.holdCard = null;
  c.fromHold = true;
  return t;
}
