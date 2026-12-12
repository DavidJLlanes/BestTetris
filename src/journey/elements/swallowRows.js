const COUNT = { A: 'astros', D: 'dust', d: 'dust', C: 'ice', H: 'holes' };

/**
 * Un agujero negro en una fila que se limpia se traga también la fila de debajo (y desaparece).
 * Lo que había en la fila tragada se recoge como con un cometa (astros, polvo, hielo y otros
 * agujeros): antes se perdía sin contar y un objetivo que pide todos los del tablero quedaba imposible.
 */
export function swallowRows(g, rows) {
  const out = new Set(rows);
  const bottom = g.board.length - 1;
  for (const y of rows) {
    const holes = g.board[y].filter((c) => c === 'H').length;
    if (!holes) continue;
    g.custom.j.holes += holes;
    const below = y + 1;
    if (below <= bottom && g.board[below].some(Boolean) && !out.has(below)) {
      out.add(below);
      for (const c of g.board[below]) if (COUNT[c]) g.custom.j[COUNT[c]]++;
    }
    g.emit('holeSwallow', { y });
  }
  return [...out].sort((a, b) => a - b);
}
