/** Pone la pieza en el tablero (ya comprobado que cabe) y devuelve las casillas que ocupa. */
export function placeCells(grid, size, piece, x, y) {
  return piece.cells.map(([cx, cy]) => {
    const i = (y + cy) * size + x + cx;
    grid[i] = piece.color;
    return i;
  });
}
