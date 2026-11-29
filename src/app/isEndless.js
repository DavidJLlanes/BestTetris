/**
 * ¿Es una partida sin final? (Zen, Deriva: el tablero se vacía al llenarse y no hay objetivo
 * ni tiempo). Esas partidas solo acaban cuando el jugador decide terminarlas.
 */
export function isEndless(g) {
  if (!g || g.hooks.noRecord || g.hooks.spectate) return false;
  return g.rules.endsOnTopOut === false && !g.rules.goalLines && !g.rules.timeLimit && !g.hooks.isComplete;
}
