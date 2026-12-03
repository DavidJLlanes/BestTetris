/**
 * Más piezas para la ronda en curso. count: suman a las que puedes colocar (runa Reloj); sin
 * count solo reponen una carta tirada (descartes). Si la cola ya se había agotado (huecos vacíos al
 * final), los rellena con piezas nuevas de la bolsa, cada una con su carta.
 */
export function extendRound(g, n, draw, { count = true } = {}) {
  const c = g.custom;
  if (count) c.limit += n; else c.extra += n;
  for (let i = 0; i < g.queue.length; i++) {
    if (g.queue[i] !== null || c.drawn >= c.limit + c.extra) continue;
    const card = draw(g);
    g.queue[i] = card.t;
    c.cardQueue[i] = card;
  }
}
