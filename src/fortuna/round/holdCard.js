/** Al reservar: la carta actual pasa a la reserva y, si había una, vuelve a jugar. */
export function holdCard(g) {
  const c = g.custom;
  c.fromHold = !!c.holdCard;
  [c.holdCard, c.curCard] = [c.curCard, c.holdCard];
}
