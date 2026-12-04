/** Lo que un talismán puede mirar de una jugada: la jugada y la situación de la partida. */
export function playContext(play, state) {
  return {
    play,
    coins: state.coins || 0,
    left: state.left ?? 0,
    deckSize: state.deckSize || 0,
    talismans: state.talismans.length,
    levels: Object.values(state.levels).reduce((a, b) => a + b, 0),
    discardsLeft: state.discardsLeft || 0,
    discarded: state.discarded || 0,
    runas: state.runas || 0,
    linesTotal: state.linesTotal || 0,
    modsInDeck: state.modsInDeck || 0,
    editions: state.talismans.filter((t) => t.ed).length,
    relics: state.relics || 0,
    crossings: state.crossings || 0,
    level: state.levels[play.kind] || 1,
  };
}
