/** Baraja (Fisher-Yates) con el azar de la partida. */
function shuffled(list, random) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

/**
 * Siguiente pieza de la ronda: sale de tu bolsa barajada (al vaciarse se vuelve a barajar).
 * Con las piezas de la ronda ya sacadas devuelve null (la cola se agota). Lleva al lado la cola de
 * cartas para saber qué carta es cada pieza (sus mejoras).
 */
export function drawCard(g) {
  const c = g.custom;
  if (c.cardQueue.length === g.queue.length + 1) { c.curCard = c.cardQueue.shift(); c.fromHold = false; } // una pieza acaba de salir de la cola
  if (c.drawn >= c.limit + (c.extra || 0)) { c.cardQueue.push(null); return null; }
  if (!c.pile.length) c.pile = shuffled(c.run.deck, g.random);
  const card = c.pile.pop();
  c.drawn++;
  c.cardQueue.push(card);
  return card.t;
}
