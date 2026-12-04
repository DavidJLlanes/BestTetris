/** Casillas a las que alcanza un potenciador con diana en (x, y): una, su fila o el 3×3 de alrededor. */
export function boostCells(size, aim, x, y) {
  if (aim === 'cell') return [y * size + x];
  if (aim === 'row') return Array.from({ length: size }, (_, k) => y * size + k);
  const out = [];
  for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
    const cx = x + dx, cy = y + dy;
    if (cx >= 0 && cy >= 0 && cx < size && cy < size) out.push(cy * size + cx);
  }
  return out;
}
