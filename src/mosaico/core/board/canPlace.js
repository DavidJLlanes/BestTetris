/** ¿Cabe la pieza con su esquina en (x, y)? */
export function canPlace(grid, size, piece, x, y) {
  for (const [cx, cy] of piece.cells) {
    const px = x + cx, py = y + cy;
    if (px < 0 || py < 0 || px >= size || py >= size || grid[py * size + px]) return false;
  }
  return true;
}
