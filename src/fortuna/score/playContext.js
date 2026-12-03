/** Lo que un talismán puede mirar de una jugada: la jugada y la situación de la partida. */
export function playContext(play, state) {
  return {
    play,
    coins: state.coins || 0,
    left: state.left ?? 0,
    deckSize: state.deckSize || 0,
    talismans: state.talismans.length,
    levels: Object.values(state.levels).reduce((a, b) => a + b, 0),
  };
}
