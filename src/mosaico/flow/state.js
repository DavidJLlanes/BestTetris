/**
 * Estado en vivo de Mosaico: la partida, lo que se arrastra, el cursor de teclado y mando, el
 * tamaño de la pantalla y la causa de la partida (libre o un nivel, más adelante).
 */
export const mz = {
  game: null,
  kind: 'free',
  drag: null,        // { slot, piece, x, y, touch, lift, target }
  cursor: { slot: 0, x: 2, y: 2, on: false },
  layout: null,
  overAt: 0,
  endAt: 0,          // Date.now() al enseñar el resultado (la canción de victoria dura un rato)
  aim: null,         // potenciador con diana esperando casilla: { id, x, y }
  bar: { on: false, i: 0 }, // barra de potenciadores con foco (teclado y mando)         // instante en que acabó la partida (para el fundido antes del resultado)
};
