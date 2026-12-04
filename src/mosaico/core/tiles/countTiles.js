/** Cuántas casillas de un tipo hay en el tablero (hielo, candados, bombas, gemas…). */
export const countTiles = (tiles, k) => tiles.reduce((s, t) => s + (t && t.k === k ? 1 : 0), 0);
