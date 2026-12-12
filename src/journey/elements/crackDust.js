/**
 * Polvo cósmico: aguanta dos líneas. La primera vez su fila se vacía salvo el polvo, que se agrieta,
 * y los agujeros negros, que se quedan para cerrarse cuando la fila se vaya de verdad (antes se
 * borraban sin contar y una constelación que pide todos sus agujeros, como Serpiente, no se podía
 * ganar). La segunda vez se rompe con la fila. Devuelve las filas que se quedan en el tablero.
 */
export function crackDust(g, rows) {
  const kept = [];
  for (const y of rows) {
    const row = g.board[y];
    if (!row.includes('D')) { g.custom.j.dust += row.filter((c) => c === 'd').length; continue; }
    kept.push(y);
    row.forEach((c, x) => { row[x] = c === 'D' ? 'd' : c === 'H' ? 'H' : null; });
    g.emit('dustCrack', { y });
  }
  return kept;
}
