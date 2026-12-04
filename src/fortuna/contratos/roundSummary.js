/** Lo que miran los contratos de una ronda en curso o acabada (g.custom y las piezas que quedan). */
export const roundSummary = (c, left = 0) => ({
  kinds: c.kinds || {}, maxStreak: c.maxStreak ?? -1, colors: c.colors || 0, discarded: c.discarded || 0,
  left, lines: c.lines || 0, plays: c.plays || 0, bestPlay: c.bestPlay || 0, target: c.target || 0,
});
