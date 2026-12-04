/** Índices de las casillas de unas filas y columnas, sin repetir. */
export function lineCells(size, { rows, cols }) {
  const set = new Set();
  rows.forEach((y) => { for (let x = 0; x < size; x++) set.add(y * size + x); });
  cols.forEach((x) => { for (let y = 0; y < size; y++) set.add(y * size + x); });
  return [...set];
}
