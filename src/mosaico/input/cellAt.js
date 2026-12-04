/** Casilla del tablero bajo el punto (x, y) en píxeles del lienzo, o null si cae fuera. */
export function cellAt(layout, x, y) {
  const { board, cell, size } = layout;
  const cx = Math.floor((x - board.x) / cell), cy = Math.floor((y - board.y) / cell);
  return cx >= 0 && cy >= 0 && cx < size && cy < size ? { x: cx, y: cy } : null;
}
