/** Filas de texto (# = bloque) → lista de celdas [x, y]. */
export function parseRows(rows) {
  const cells = [];
  rows.forEach((r, y) => [...r].forEach((ch, x) => { if (ch === '#') cells.push([x, y]); }));
  return cells;
}
