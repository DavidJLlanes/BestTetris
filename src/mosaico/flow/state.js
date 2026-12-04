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
  overAt: 0,         // instante en que acabó la partida (para el fundido antes del resultado)
};
