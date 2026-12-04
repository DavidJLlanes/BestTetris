/** Filas y columnas llenas: { rows: [y…], cols: [x…] }. */
export function fullLines(grid, size) {
  const rows = [], cols = [];
  for (let k = 0; k < size; k++) {
    let r = true, c = true;
    for (let j = 0; j < size && (r || c); j++) {
      if (!grid[k * size + j]) r = false;
      if (!grid[j * size + k]) c = false;
    }
    if (r) rows.push(k);
    if (c) cols.push(k);
  }
  return { rows, cols };
}
